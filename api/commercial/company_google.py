"""Google OAuth for company resources."""

import base64
import hashlib
import os
import tempfile
from pathlib import Path
from urllib.parse import urlencode, urlsplit

import httpx
from django.conf import settings

TOKEN_URL = "https://oauth2.googleapis.com/token"
REVOKE_URL = "https://oauth2.googleapis.com/revoke"
GMAIL = "https://gmail.googleapis.com/gmail/v1/users/me"
DRIVE = "https://www.googleapis.com/drive/v3"
SCOPES = {
    "gmail": "https://www.googleapis.com/auth/gmail.readonly",
    "drive": "https://www.googleapis.com/auth/drive.metadata.readonly",
}


class GoogleFailure(Exception):
    pass


FAILURE_CODES = (
    "access_denied", "account_mismatch", "authorization_expired", "grant_storage_unavailable",
    "provider_unavailable", "revocation_failed", "setup_required", "unexpected_grant",
)


def failure_code(exc):
    """The public code of a failure, taken from the fixed list so no exception text reaches a client."""
    return next((code for code in FAILURE_CODES if code == str(exc)), "provider_unavailable")


def configuration(provider):
    clients = settings.COMPANY_GOOGLE_CLIENTS
    client = clients.get(provider, {})
    uri = settings.COMPANY_GOOGLE_REDIRECT_URI
    url = urlsplit(uri)
    if not all(client.get(key) for key in ("client_id", "client_secret", "account_email")) or not settings.COMPANY_GOOGLE_GRANTS_DIR:
        raise GoogleFailure("setup_required")
    if url.scheme != "https" or not url.hostname or url.username or url.password or url.query or url.fragment:
        raise GoogleFailure("setup_required")
    if url.path != "/api/v1/commercial/company-connections/google-callback/":
        raise GoogleFailure("setup_required")
    if any(name != provider and other.get("client_id") == client["client_id"] for name, other in clients.items()):
        raise GoogleFailure("setup_required")
    return {"client_id": client["client_id"], "client_secret": client["client_secret"], "redirect_uri": uri}


def authorization_url(connection, state, verifier):
    client = configuration(connection.provider)
    if connection.account_email.casefold() != settings.COMPANY_GOOGLE_CLIENTS[connection.provider]["account_email"].casefold():
        raise GoogleFailure("account_mismatch")
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    return "https://accounts.google.com/o/oauth2/v2/auth?" + urlencode({
        "client_id": client["client_id"], "redirect_uri": client["redirect_uri"],
        "response_type": "code", "scope": SCOPES[connection.provider], "state": state,
        "access_type": "offline", "prompt": "consent select_account", "login_hint": connection.account_email,
        "code_challenge": challenge, "code_challenge_method": "S256",
    })


def grant_path(provider):
    directory = Path(settings.COMPANY_GOOGLE_GRANTS_DIR)
    try:
        if not directory.is_absolute() or not directory.is_dir() or directory.stat().st_mode & 0o077:
            raise GoogleFailure("grant_storage_unavailable")
    except OSError:
        raise GoogleFailure("grant_storage_unavailable") from None
    return directory / (provider + ".grant")


def read_grant(provider):
    try:
        return grant_path(provider).read_text(encoding="utf-8")
    except FileNotFoundError:
        return ""
    except OSError:
        raise GoogleFailure("grant_storage_unavailable") from None


def write_grant(provider, grant):
    path = grant_path(provider)
    candidate = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, mode="w", encoding="utf-8", delete=False) as handle:
            candidate = Path(handle.name)
            handle.write(grant)
            handle.flush()
            os.fsync(handle.fileno())
        candidate.replace(path)
    except OSError:
        raise GoogleFailure("grant_storage_unavailable") from None
    finally:
        if candidate is not None:
            candidate.unlink(missing_ok=True)


def remove_grant(provider):
    try:
        grant_path(provider).unlink(missing_ok=True)
    except OSError:
        raise GoogleFailure("grant_storage_unavailable") from None


def request_json(http, method, url, *, data=None, params=None, access=None, missing=False):
    try:
        response = http.request(
            method, url, data=data, params=params,
            headers={"Authorization": f"Bearer {access}"} if access else None,
        )
        if response.status_code in (404, 410) and missing:
            return None
        response.raise_for_status()
        return response.json()
    except httpx.HTTPStatusError as exc:
        status = exc.response.status_code
        if (status == 400 and url == TOKEN_URL) or status == 401:
            raise GoogleFailure("authorization_expired") from None
        if status in (403, 404):
            raise GoogleFailure("access_denied") from None
        raise GoogleFailure("provider_unavailable") from None
    except (httpx.HTTPError, ValueError):
        raise GoogleFailure("provider_unavailable") from None


def exchange(http, provider, code, verifier):
    token = request_json(http, "POST", TOKEN_URL, data={
        **configuration(provider), "grant_type": "authorization_code", "code": code, "code_verifier": verifier,
    })
    if token.get("scope") != SCOPES[provider] or not token.get("refresh_token") or not token.get("access_token"):
        raise GoogleFailure("unexpected_grant")
    return token["access_token"], token["refresh_token"]


def refresh(http, provider, grant):
    client = configuration(provider)
    token = request_json(http, "POST", TOKEN_URL, data={
        "client_id": client["client_id"], "client_secret": client["client_secret"],
        "grant_type": "refresh_token", "refresh_token": grant,
    })
    if token.get("scope", SCOPES[provider]) != SCOPES[provider] or not token.get("access_token"):
        raise GoogleFailure("unexpected_grant")
    return token["access_token"]


def revoke(http, grant):
    try:
        response = http.post(REVOKE_URL, data={"token": grant})
        if response.status_code == 400 and response.json().get("error") == "invalid_token":
            return
        response.raise_for_status()
    except (httpx.HTTPError, ValueError):
        raise GoogleFailure("revocation_failed") from None


def gmail_profile(http, access):
    return request_json(http, "GET", GMAIL + "/profile", access=access)


def drive_folder(http, access, folder_id):
    folder = request_json(http, "GET", f"{DRIVE}/files/{folder_id}", access=access, params={
        "supportsAllDrives": "true", "fields": "id,mimeType,trashed,driveId",
    })
    if folder.get("mimeType") != "application/vnd.google-apps.folder" or folder.get("trashed"):
        raise GoogleFailure("access_denied")
    return folder


def verify_source(http, connection, access):
    if connection.provider == "gmail":
        email = gmail_profile(http, access).get("emailAddress")
    else:
        about = request_json(http, "GET", DRIVE + "/about", access=access, params={"fields": "user(emailAddress)"})
        email = about.get("user", {}).get("emailAddress")
    if not isinstance(email, str) or email.casefold() != connection.account_email.casefold():
        raise GoogleFailure("account_mismatch")
    if connection.provider == "drive":
        drive_folder(http, access, connection.drive_folder_id)
