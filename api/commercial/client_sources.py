"""Build Owner-only CRM views from the existing company source replicas."""

from datetime import UTC, datetime, timedelta
from email.utils import getaddresses
from urllib.parse import quote

from django.db.models import F
from django.utils import timezone
from django.utils.dateparse import parse_datetime

from commercial.services import follow_up_ref
from commercial.models import CompanyConnection, CompanyContactVerification, CompanySourceLink
from os_ui.models import Opportunity
from work.models import Task

HIDDEN_ERRORS = {"access_denied", "authorization_expired", "unexpected_grant"}
VISIBLE_LIMIT = 40


def available(connection):
    return connection.authorized and connection.sync_error not in HIDDEN_ERRORS


def next_action(client):
    opportunities = list(client.opportunities.exclude(stage__in=[Opportunity.Stage.WON, Opportunity.Stage.LOST]))
    references = {follow_up_ref(opportunity): opportunity for opportunity in opportunities}
    task = (
        Task.objects.filter(status__in=Task.OPEN, external_ref__in=references)
        .order_by(F("due_date").asc(nulls_last=True), "pk")
        .first()
    )
    if task:
        return {"title": task.title, "due_date": task.due_date, "task_id": task.pk}
    for opportunity in opportunities:
        if opportunity.next_action.strip():
            return {"title": opportunity.next_action, "due_date": opportunity.follow_up_date, "task_id": None}
    return None


def verified_clients():
    matches = {}
    for address, current, client_id in CompanyContactVerification.objects.values_list(
        "email", "contact__email", "contact__client_id"
    ):
        if address.casefold() == current.casefold():
            matches.setdefault(address.casefold(), set()).add(client_id)
    return matches


def gmail_record(thread_id, messages, account, verified):
    ordered = sorted(messages, key=lambda item: item["timestamp_ms"], reverse=True)
    participants = {
        address.casefold()
        for message in ordered
        for _, address in getaddresses(
            [message["headers"].get(header, "") for header in ("from", "to", "cc")]
        )
        if address and address.casefold() != account
    }
    matches = set().union(*(verified.get(address, set()) for address in participants))
    return {
        "object_id": thread_id,
        "title": next((message["headers"].get("subject") for message in ordered if message["headers"].get("subject")), ""),
        "activity": datetime.fromtimestamp(ordered[0]["timestamp_ms"] / 1000, tz=UTC),
        "participants": sorted(participants),
        "mime_type": "",
        "archived": all(message["archived"] for message in ordered),
        "url": f"https://mail.google.com/mail/u/{quote(account, safe='')}/#all/{quote(thread_id, safe='')}",
        "matches": matches,
    }


def source_records(connection, verified):
    if not available(connection):
        return []
    if connection.provider == CompanyConnection.Provider.GMAIL:
        threads = {}
        for metadata in connection.items.values_list("metadata", flat=True).iterator():
            threads.setdefault(metadata["thread_id"], []).append(metadata)
        account = connection.account_email.casefold()
        return [gmail_record(key, messages, account, verified) for key, messages in threads.items()]
    return [
        {
            "object_id": provider_id, "title": metadata["name"], "activity": parse_datetime(metadata["modified_at"]),
            "participants": [], "mime_type": metadata["mime_type"], "archived": False, "matches": set(),
            "url": f"https://drive.google.com/open?id={quote(provider_id, safe='')}",
        }
        for provider_id, metadata in connection.items.values_list("provider_id", "metadata").iterator()
    ]


def source_records_for_client(client, query):
    matches = verified_clients()
    all_links = {}
    for link in CompanySourceLink.objects.all():
        all_links.setdefault((link.provider, link.account_email), {})[link.object_id] = link
    connections = {connection.provider: connection for connection in CompanyConnection.objects.all()}
    groups = []
    for provider in CompanyConnection.Provider.values:
        connection = connections.get(provider)
        account = connection.account_email.casefold() if connection else ""
        links = all_links.get((provider, account), {})
        metadata = sorted(
            source_records(connection, matches) if connection else [],
            key=lambda item: (item["activity"], item["object_id"]), reverse=True,
        )
        linked = []
        candidates = []
        for item in metadata:
            clients = item.pop("matches")
            item["match"] = (
                "ambiguous" if client.pk in clients and len(clients) > 1
                else "suggested" if clients == {client.pk} else ""
            )
            link = links.get(item["object_id"])
            if link:
                if link.client_id == client.pk:
                    linked.append({**item, "link_id": link.pk})
            elif not query or query in f"{item['title']} {' '.join(item['participants'])} {item['object_id']}".casefold():
                candidates.append({**item, "link_id": None})
        linked_ids = {row["link_id"] for row in linked}
        for (kind, _), source_links in all_links.items():
            if kind == provider:
                linked.extend(
                    {
                        "object_id": "", "title": "", "activity": None, "participants": [], "mime_type": "",
                        "archived": False, "url": "", "match": "", "link_id": link.pk,
                    }
                    for link in source_links.values()
                    if link.client_id == client.pk and link.pk not in linked_ids
                )
        candidates.sort(key=lambda item: not bool(item["match"]))
        stale = connection and (not connection.last_synced_at or connection.last_synced_at < timezone.now() - timedelta(minutes=30))
        groups.append({
            "provider": provider,
            "account": account,
            "status": connection.status if connection else "unregistered",
            "error": connection.sync_error if connection else "",
            "stale": bool(stale),
            "linked": linked,
            "candidates": candidates[:VISIBLE_LIMIT],
            "more": len(candidates) > VISIBLE_LIMIT,
        })
    return groups
