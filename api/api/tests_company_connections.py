from django.urls import reverse

from api.tests import APITestCaseBase
from commercial.models import CompanyConnection
from governance.models import ChangeRecord


class CompanyConnectionTests(APITestCaseBase):
    def setUp(self):
        super().setUp()
        self.url = reverse("api-company-connection-list")
        self.gmail = {"provider": "gmail", "account_email": "sales@example.com"}
        self.drive = {
            "provider": "drive",
            "account_email": "files@example.com",
            "drive_folder_id": "Company-folder_123",
        }

    def _register(self, payload):
        return self.client.post(self.url, payload, content_type="application/json")

    def _edit(self, url, payload, **headers):
        return self.client.patch(url, payload, content_type="application/json", **headers)

    def test_requires_verified_owner_session(self):
        connection = CompanyConnection.objects.create(**self.gmail)
        detail_url = reverse("api-company-connection-detail", args=[connection.pk])

        def assert_denied():
            self.assertEqual(self.client.get(self.url).status_code, 403)
            self.assertEqual(self.client.get(detail_url).status_code, 403)
            self.assertEqual(self._register(self.drive).status_code, 403)
            self.assertEqual(self._edit(detail_url, {"paused": True}).status_code, 403)
            for action in ("authorize", "revoke"):
                self.assertEqual(self.client.post(detail_url + action + "/").status_code, 403)
            self.assertEqual(self.client.get(reverse("api-company-connection-google-callback")).status_code, 403)

        assert_denied()
        self._make_user("commercial-user", "os-commercial", can_request=True)
        assert_denied()
        owner = self._make_user("unverified-owner", "os-owner", verified=False)
        self.client.force_login(owner)
        assert_denied()
        self.assertFalse(CompanyConnection.objects.get(pk=connection.pk).paused)

    def test_registers_one_resource_per_provider_and_audits_the_owner(self):
        owner = self._make_user("connections-owner", "os-owner")
        gmail = self._register(self.gmail)
        drive = self._register(self.drive)

        self.assertEqual(gmail.status_code, 201, gmail.json())
        self.assertEqual(drive.status_code, 201, drive.json())
        self.assertEqual(gmail.json()["status"], "authorization_required")
        self.assertEqual(drive.json()["drive_folder_id"], self.drive["drive_folder_id"])
        self.assertEqual(self._register({**self.gmail, "account_email": "other@example.com"}).status_code, 400)
        self.assertEqual([item["provider"] for item in self.client.get(self.url).json()], ["drive", "gmail"])
        records = ChangeRecord.objects.filter(actor=owner, object_type="company-connections")
        self.assertEqual(records.filter(action=ChangeRecord.Action.CREATE).count(), 2)

    def test_rejects_invalid_resource_shapes_and_extra_fields(self):
        self._make_user("connections-owner", "os-owner")
        for payload, field in (
            ({**self.gmail, "account_email": "invalid"}, "account_email"),
            ({**self.gmail, "drive_folder_id": "some-folder"}, "drive_folder_id"),
            ({**self.drive, "drive_folder_id": ""}, "drive_folder_id"),
            ({**self.drive, "drive_folder_id": "https://example.com/folder"}, "drive_folder_id"),
            ({**self.gmail, "provider": "calendar"}, "provider"),
            ({**self.gmail, "access_token": "unexpected-field"}, "access_token"),
            ({**self.gmail, "status": "connected"}, "status"),
        ):
            with self.subTest(field=field):
                response = self._register(payload)
                self.assertEqual(response.status_code, 400, response.json())
                self.assertIn(field, response.json())
        self.assertFalse(CompanyConnection.objects.exists())

    def test_owner_can_pause_and_resume_with_stale_write_protection(self):
        self._make_user("connections-owner", "os-owner")
        connection = self._register(self.drive).json()
        detail_url = reverse("api-company-connection-detail", args=[connection["id"]])
        self.assertEqual(self.client.get(detail_url).json(), connection)

        paused = self._edit(detail_url, {"paused": True}, HTTP_X_BASE_VERSION=connection["updated_at"])
        self.assertEqual(paused.status_code, 200)
        self.assertEqual(paused.json()["status"], "paused")
        self.assertEqual(self._edit(detail_url, {"paused": False}, HTTP_X_BASE_VERSION=connection["updated_at"]).status_code, 409)
        self.assertEqual(self._edit(detail_url, {"drive_folder_id": ""}).status_code, 400)
        self.assertEqual(self._edit(detail_url, {"provider": "gmail"}).status_code, 400)

        unchanged = self._edit(detail_url, {"paused": True})
        self.assertEqual(unchanged.json()["updated_at"], paused.json()["updated_at"])
        resumed = self._edit(detail_url, {"paused": False}, HTTP_X_BASE_VERSION=paused.json()["updated_at"])
        self.assertEqual(resumed.status_code, 200)
        self.assertEqual(resumed.json()["status"], "authorization_required")
        records = ChangeRecord.objects.filter(object_type="company-connections", action=ChangeRecord.Action.UPDATE)
        self.assertEqual(records.count(), 2)
        self.assertTrue(records.filter(changes__paused={"before": False, "after": True}).exists())
