import hashlib
import tempfile
from urllib.parse import parse_qs, urlsplit
from unittest.mock import patch

import httpx
from django.test import TestCase, override_settings
from django.urls import reverse
from django.utils import timezone

from api.tests import APITestCaseBase
from commercial import company_google as google
from commercial.company_sync import sync_connection
from commercial.models import CompanyConnection, CompanySourceItem

EMAIL = "shared@example.com"
CALLBACK = "https://os.example.com/api/v1/commercial/company-connections/google-callback/"


@override_settings(
    COMPANY_GOOGLE_CLIENTS={"gmail": {"client_id": "test-client", "client_secret": "test-value", "account_email": EMAIL}},
    COMPANY_GOOGLE_REDIRECT_URI=CALLBACK,
)
class CompanyGoogleTests(APITestCaseBase):
    def setUp(self):
        super().setUp()
        self._make_user("google-owner", "os-owner")
        self.connection = CompanyConnection.objects.create(provider="gmail", account_email=EMAIL)
        directory = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(override_settings(COMPANY_GOOGLE_GRANTS_DIR=directory))
        self.authorize_url = reverse("api-company-connection-authorize", args=[self.connection.pk])
        self.callback_url = reverse("api-company-connection-google-callback")
        self.revoke_url = reverse("api-company-connection-revoke", args=[self.connection.pk])

    def _start(self):
        response = self.client.post(self.authorize_url)
        self.assertEqual(response.status_code, 200, response.content)
        return parse_qs(urlsplit(response.json()["url"]).query)

    def _http(self, handler):
        client = httpx.Client(transport=httpx.MockTransport(handler))
        return patch("commercial.company_google.httpx.Client", return_value=client)

    def test_consent_links_the_selected_account_and_revoke_clears_the_replica(self):
        consent = self._start()
        self.assertEqual(consent["scope"], [google.SCOPES["gmail"]])
        self.assertEqual(consent["code_challenge_method"], ["S256"])
        consumed = []

        def respond(request):
            consumed.append(str(request.url))
            if str(request.url) == google.TOKEN_URL:
                payload = parse_qs(request.content.decode())
                self.assertEqual(payload["redirect_uri"], [CALLBACK])
                self.assertIn("code_verifier", payload)
                self.assertNotEqual(payload["code_verifier"], consent["code_challenge"])
                return httpx.Response(200, json={
                    "scope": google.SCOPES["gmail"], "access_token": "issued-access", "refresh_token": "issued-refresh",
                })
            if str(request.url) == google.GMAIL + "/profile":
                self.assertEqual(request.headers["Authorization"], "Bearer issued-access")
                return httpx.Response(200, json={"emailAddress": EMAIL})
            self.assertEqual(str(request.url), google.REVOKE_URL)
            self.assertEqual(parse_qs(request.content.decode())["token"], ["issued-refresh"])
            return httpx.Response(200)

        callback = {"state": consent["state"][0], "code": "consent-code"}
        with self._http(respond):
            response = self.client.get(self.callback_url, callback)
        self.assertTrue(response.url.endswith("=connected"), response.url)
        self.assertEqual(response["Referrer-Policy"], "no-referrer")
        self.connection.refresh_from_db()
        self.assertTrue(self.connection.authorized)
        self.assertEqual(self.connection.oauth_state, "")
        self.assertEqual(google.grant_path("gmail").stat().st_mode & 0o777, 0o600)
        self.assertTrue(self.client.get(self.callback_url, callback).url.endswith("=invalid_state"))
        self.assertEqual(len(consumed), 2)

        CompanySourceItem.objects.create(connection=self.connection, provider_id="some-item", metadata={})
        with self._http(respond):
            response = self.client.post(self.revoke_url)
        self.assertEqual(response.status_code, 200, response.content)
        self.assertFalse(response.json()["authorized"])
        self.assertFalse(google.grant_path("gmail").exists())
        self.assertFalse(CompanySourceItem.objects.exists())

    def test_wrong_google_account_does_not_leave_a_local_grant(self):
        consent = self._start()

        def respond(request):
            if str(request.url) == google.TOKEN_URL:
                return httpx.Response(200, json={
                    "scope": google.SCOPES["gmail"], "access_token": "issued-access", "refresh_token": "issued-refresh",
                })
            if str(request.url) == google.GMAIL + "/profile":
                return httpx.Response(200, json={"emailAddress": "personal@example.net"})
            self.assertEqual(str(request.url), google.REVOKE_URL)
            return httpx.Response(200)

        with self._http(respond):
            response = self.client.get(self.callback_url, {"state": consent["state"][0], "code": "consent-code"})
        self.assertTrue(response.url.endswith("=account_mismatch"), response.url)
        self.connection.refresh_from_db()
        self.assertFalse(self.connection.authorized)
        self.assertFalse(google.grant_path("gmail").exists())

    def test_oauth_state_is_bound_to_the_initiating_session(self):
        consent = self._start()
        self.connection.refresh_from_db()
        self.assertNotEqual(self.connection.oauth_state, consent["state"][0])
        self.assertNotEqual(self.connection.oauth_state, hashlib.sha256(consent["state"][0].encode()).hexdigest())
        self._make_user("another-google-owner", "os-owner")
        with patch("commercial.company_google.exchange") as exchange:
            self.assertTrue(self.client.get(self.callback_url, {"state": consent["state"][0], "code": "code"}).url.endswith("=invalid_state"))
        exchange.assert_not_called()


class CompanySyncTests(TestCase):
    def _sync(self, connection, routes):
        def respond(request):
            if str(request.url) == google.TOKEN_URL:
                return httpx.Response(200, json={"access_token": "refreshed"})
            return routes(request)

        http = httpx.Client(transport=httpx.MockTransport(respond))
        with patch("commercial.company_google.read_grant", return_value="stored"), patch(
            "commercial.company_google.configuration", return_value={"client_id": "one", "client_secret": "value"}
        ), patch("commercial.company_sync.httpx.Client", return_value=http):
            sync_connection(connection.pk)
        connection.refresh_from_db()

    def test_gmail_expired_checkpoint_restarts_backfill_and_history_removes_deleted_mail(self):
        connection = CompanyConnection.objects.create(provider="gmail", account_email=EMAIL, authorized=True, sync_cursor="old")
        CompanySourceItem.objects.create(connection=connection, provider_id="previous", metadata={})

        def full(request):
            path = request.url.path
            if path.endswith("/history"):
                return httpx.Response(404)
            if path.endswith("/profile"):
                return httpx.Response(200, json={"historyId": "fresh"})
            if path.endswith("/messages"):
                self.assertTrue(request.url.params["q"].startswith("after:"))
                return httpx.Response(200, json={"messages": [{"id": "mail"}]})
            self.assertEqual(request.url.params["format"], "metadata")
            return httpx.Response(200, json={
                "id": "mail", "threadId": "first-thread", "internalDate": str(int(timezone.now().timestamp() * 1000)),
                "labelIds": ["INBOX"], "payload": {"headers": [{"name": "Subject", "value": "Pilot"}]},
            })

        self._sync(connection, full)
        self.assertEqual(connection.sync_cursor, "fresh")
        self.assertEqual(list(connection.items.values_list("provider_id", flat=True)), ["mail"])

        def partial(request):
            if request.url.path.endswith("/history"):
                self.assertEqual(request.url.params["startHistoryId"], "fresh")
                return httpx.Response(200, json={"history": [{"messages": [{"id": "mail"}]}], "historyId": "next"})
            return httpx.Response(404)

        self._sync(connection, partial)
        self.assertEqual(connection.sync_cursor, "next")
        self.assertFalse(connection.items.exists())

    def test_drive_limits_replica_to_direct_children_and_removes_unshared_files(self):
        connection = CompanyConnection.objects.create(
            provider="drive", account_email=EMAIL, drive_folder_id="approved", authorized=True,
        )
        file = {"id": "file", "parents": ["approved"], "name": "Pilot", "mimeType": "text/plain", "modifiedTime": "2026-01-02T00:00:00Z"}

        def full(request):
            match request.url.path:
                case "/drive/v3/files/approved":
                    return httpx.Response(200, json={"mimeType": "application/vnd.google-apps.folder"})
                case "/drive/v3/changes/startPageToken":
                    return httpx.Response(200, json={"startPageToken": "drive-start"})
                case "/drive/v3/files":
                    self.assertEqual(request.url.params["q"], "'approved' in parents and trashed = false")
                    return httpx.Response(200, json={"files": [file, {**file, "id": "other", "parents": ["unapproved"]}]})
            self.fail(str(request.url))

        self._sync(connection, full)
        self.assertEqual(connection.items.get().provider_id, "file")
        self.assertEqual(connection.sync_cursor, "drive-start")

        def partial(request):
            if request.url.path.endswith("/changes"):
                self.assertEqual(request.url.params["pageToken"], "drive-start")
                return httpx.Response(200, json={
                    "changes": [{"fileId": "file", "removed": True}], "newStartPageToken": "drive-next",
                })
            return full(request)

        self._sync(connection, partial)
        self.assertEqual(connection.sync_cursor, "drive-next")
        self.assertFalse(connection.items.exists())

    def test_pause_prevents_provider_requests(self):
        connection = CompanyConnection.objects.create(provider="gmail", account_email=EMAIL, authorized=True, paused=True)
        with patch("commercial.company_google.read_grant") as read:
            sync_connection(connection.pk)
        read.assert_not_called()


class FailureCodeTests(TestCase):
    def test_only_known_codes_reach_the_client(self):
        self.assertEqual(google.failure_code(google.GoogleFailure("account_mismatch")), "account_mismatch")
        self.assertEqual(google.failure_code(google.GoogleFailure("Traceback: secret detail")), "provider_unavailable")
