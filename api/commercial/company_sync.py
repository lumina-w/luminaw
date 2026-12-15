"""Idempotent metadata replication for the approved sources."""

from datetime import timedelta
from urllib.parse import quote

import httpx
from django.db import transaction
from django.utils import timezone

from commercial import company_google as google
from commercial.models import CompanyConnection, CompanySourceItem

BACKFILL = timedelta(days=30)
MAX_PAGES = 20
DRIVE_FIELDS = "id,name,mimeType,modifiedTime,trashed,parents"


def pages(http, access, url, params, *, missing=False):
    for _ in range(MAX_PAGES):
        page = google.request_json(http, "GET", url, params=params, access=access, missing=missing)
        yield page
        if not page or not page.get("nextPageToken"):
            return
        params = {**params, "pageToken": page["nextPageToken"]}
    raise google.GoogleFailure("sync_limit")


def gmail_changes(http, access, cursor, now):
    if cursor:
        ids = set()
        for page in pages(http, access, google.GMAIL + "/history", {"startHistoryId": cursor}, missing=True):
            if page is None:
                break
            for history in page.get("history", []):
                ids.update(item["id"] for item in history.get("messages", []))
        else:
            return ids, page["historyId"], False

    checkpoint = google.gmail_profile(http, access)["historyId"]
    earliest = int((now - BACKFILL).timestamp())
    ids = {
        item["id"]
        for page in pages(http, access, google.GMAIL + "/messages", {"q": f"after:{earliest}", "maxResults": 100})
        for item in page.get("messages", [])
    }
    return ids, checkpoint, True


def gmail_items(http, access, cursor, now):
    ids, checkpoint, replace = gmail_changes(http, access, cursor, now)
    items = {}
    for message_id in sorted(ids):
        item = google.request_json(
            http, "GET", f"{google.GMAIL}/messages/{quote(message_id, safe='')}",
            access=access, missing=True, params={
                "format": "metadata", "metadataHeaders": ["Subject", "From", "To", "Cc"],
            },
        )
        items[message_id] = None
        if not item or {"TRASH", "SPAM", "DRAFT"} & set(item.get("labelIds", [])):
            continue
        timestamp = int(item["internalDate"])
        if timestamp < int((now - BACKFILL).timestamp() * 1000):
            continue
        items[message_id] = {
            "thread_id": item["threadId"], "timestamp_ms": timestamp,
            "archived": "INBOX" not in item.get("labelIds", []),
            "outgoing": "SENT" in item.get("labelIds", []),
            "headers": {header["name"].lower(): header["value"] for header in item.get("payload", {}).get("headers", [])},
        }
    return items, checkpoint, replace


def drive_item(item, folder_id):
    if item.get("trashed") or folder_id not in item.get("parents", []):
        return None
    if item["mimeType"] in {"application/vnd.google-apps.folder", "application/vnd.google-apps.shortcut"}:
        return None
    return {"name": item["name"], "mime_type": item["mimeType"], "modified_at": item["modifiedTime"]}


def drive_items(http, access, cursor, folder_id):
    folder = google.drive_folder(http, access, folder_id)
    shared = {"driveId": folder["driveId"]} if folder.get("driveId") else {}
    flags = {"supportsAllDrives": "true"}
    if cursor:
        items = {}
        params = {**flags, **shared, "pageToken": cursor, "includeItemsFromAllDrives": "true",
                  "fields": f"nextPageToken,newStartPageToken,changes(fileId,removed,file({DRIVE_FIELDS}))"}
        for page in pages(http, access, google.DRIVE + "/changes", params, missing=True):
            if page is None:
                break
            for change in page.get("changes", []):
                item = change.get("file")
                items[change["fileId"]] = None if change.get("removed") or not item else drive_item(item, folder_id)
        else:
            return items, page["newStartPageToken"], False

    checkpoint = google.request_json(http, "GET", google.DRIVE + "/changes/startPageToken", access=access, params={
        **flags, **shared,
    })["startPageToken"]
    params = {**flags, **shared, "includeItemsFromAllDrives": "true", "pageSize": 1000,
              "q": f"'{folder_id}' in parents and trashed = false",
              "fields": f"nextPageToken,incompleteSearch,files({DRIVE_FIELDS})"}
    if shared:
        params["corpora"] = "drive"
    items = {}
    for page in pages(http, access, google.DRIVE + "/files", params):
        if page.get("incompleteSearch"):
            raise google.GoogleFailure("sync_incomplete")
        items.update((item["id"], drive_item(item, folder_id)) for item in page.get("files", []))
    return items, checkpoint, True


def sync_connection(connection_id):
    connection = CompanyConnection.objects.filter(pk=connection_id, authorized=True, paused=False).first()
    if connection is None:
        return
    now = timezone.now()
    unchanged = CompanyConnection.objects.filter(
        pk=connection.pk, updated_at=connection.updated_at,
        sync_cursor=connection.sync_cursor, last_synced_at=connection.last_synced_at,
    )
    try:
        grant = google.read_grant(connection.provider)
        if not grant:
            raise google.GoogleFailure("authorization_expired")
        with httpx.Client(timeout=10, trust_env=False) as http:
            access = google.refresh(http, connection.provider, grant)
            if connection.provider == "gmail":
                items, checkpoint, replace = gmail_items(http, access, connection.sync_cursor, now)
            else:
                items, checkpoint, replace = drive_items(http, access, connection.sync_cursor, connection.drive_folder_id)
    except (google.GoogleFailure, KeyError, TypeError, ValueError, AttributeError) as exc:
        error = str(exc) if isinstance(exc, google.GoogleFailure) else "provider_unavailable"
        if error == "access_denied":
            with transaction.atomic():
                current = unchanged.select_for_update().first()
                if current is not None:
                    current.reset_sync()
                    current.sync_error = error
                    current.save(update_fields=["sync_cursor", "sync_error", "last_synced_at"])
        else:
            unchanged.update(sync_error=error)
        return

    with transaction.atomic():
        current = unchanged.select_for_update().first()
        if current is None:
            return
        stored = CompanySourceItem.objects.filter(connection=current)
        if replace:
            stored.delete()
        else:
            stored.filter(provider_id__in=[key for key, item in items.items() if item is None]).delete()
        CompanySourceItem.objects.bulk_create(
            [CompanySourceItem(connection=current, provider_id=key, metadata=item) for key, item in items.items() if item is not None],
            update_conflicts=True, unique_fields=["connection", "provider_id"], update_fields=["metadata"],
        )
        current.sync_cursor = checkpoint
        current.last_synced_at = now
        current.sync_error = ""
        current.save(update_fields=["sync_cursor", "last_synced_at", "sync_error"])
