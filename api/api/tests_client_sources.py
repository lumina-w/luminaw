from datetime import date

from django.urls import reverse
from django.utils import timezone

from api.tests import APITestCaseBase
from commercial.models import CompanyConnection, CompanySourceItem, CompanySourceLink
from commercial.services import follow_up_ref
from os_ui.models import Client, Contact, Opportunity
from work.models import Task


class ClientSourceTests(APITestCaseBase):
    def setUp(self):
        super().setUp()
        self.crm = self.client_obj
        self.url = reverse("api-client-source-records", args=[self.crm.pk])
        self.contact = Contact.objects.create(client=self.crm, name="Ana", email="ana@example.com")
        self.other = Client.objects.create(name="Other client", contact_name="Other", email="other@example.com")
        self.gmail = CompanyConnection.objects.create(
            provider="gmail", account_email="shared@example.com", authorized=True, last_synced_at=timezone.now(),
        )
        self.drive = CompanyConnection.objects.create(
            provider="drive", account_email="drive@example.com", drive_folder_id="approved", authorized=True,
        )
        self.mail_metadata = {
            "thread_id": "thread",
            "timestamp_ms": 1710057900000,
            "archived": True,
            "headers": {"subject": "First meeting", "from": "Ana <ana@example.com>", "to": "shared@example.com"},
        }
        CompanySourceItem.objects.create(connection=self.gmail, provider_id="message", metadata=self.mail_metadata)
        CompanySourceItem.objects.create(
            connection=self.drive, provider_id="document", metadata={
                "name": "Scope", "mime_type": "application/pdf", "modified_at": "2026-10-03T10:00:00Z",
            },
        )

    def group(self, provider):
        result = self.client.get(self.url)
        self.assertEqual(result.status_code, 200, result.content)
        self.assertEqual(result["Cache-Control"], "no-store")
        return next(row for row in result.json()["sources"] if row["provider"] == provider)

    def attach(self, provider, item, account=None, client=None):
        url = reverse("api-client-source-records", args=[(client or self.crm).pk])
        return self.client.post(
            url, {"provider": provider.provider, "account": account or provider.account_email, "object_id": item},
            content_type="application/json",
        )

    def confirm(self, contact):
        return self.client.put(
            reverse("api-client-source-contact", args=[contact.client_id, contact.pk]),
            {"email": contact.email}, content_type="application/json",
        )

    def test_only_mfa_verified_owner_reads_and_links(self):
        self.assertEqual(self.client.get(self.url).status_code, 403)
        self._make_user("crm-collaborator", "os-commercial")
        self.assertEqual(self.client.get(self.url).status_code, 403)
        self.assertEqual(self.attach(self.gmail, "thread").status_code, 403)
        self.assertEqual(self.confirm(self.contact).status_code, 403)
        owner = self._make_user("crm-unverified-owner", "os-owner", verified=False)
        self.client.force_login(owner)
        self.assertEqual(self.client.get(self.url).status_code, 403)

    def test_matches_confirmed_addresses_and_keeps_ambiguous_threads_unassigned(self):
        self._make_user("crm-owner", "os-owner")
        self.assertEqual(self.group("gmail")["candidates"][0]["match"], "")
        self.assertEqual(self.confirm(self.contact).status_code, 204)
        second = Contact.objects.create(client=self.other, name="Shared contact", email="ANA@example.com")
        suggested = self.group("gmail")["candidates"][0]
        self.assertEqual(suggested["match"], "suggested")
        self.assertEqual(suggested["participants"], ["ana@example.com"])
        self.assertTrue(suggested["archived"])
        search = reverse("api-client-source-search", args=[self.crm.pk])
        result = self.client.post(search, {"query": "FIRST MEETING"}, content_type="application/json")
        self.assertEqual(result.status_code, 200, result.content)
        self.assertEqual(result.json()["sources"][0]["candidates"][0]["object_id"], "thread")
        result = self.client.post(search, {"query": "no such thread"}, content_type="application/json")
        self.assertEqual(result.json()["sources"][0]["candidates"], [])
        self.assertEqual(self.confirm(second).status_code, 204)
        self.assertEqual(self.group("gmail")["candidates"][0]["match"], "ambiguous")
        self.assertFalse(CompanySourceLink.objects.exists())
        second.email = "new@example.com"
        second.save(update_fields=["email"])
        self.assertEqual(self.group("gmail")["candidates"][0]["match"], "suggested")

    def test_manual_links_survive_replica_refresh_and_require_the_same_account(self):
        self._make_user("crm-owner", "os-owner")
        self.assertEqual(self.attach(self.gmail, "thread", account="wrong@example.com").status_code, 409)
        self.assertEqual(self.attach(self.gmail, "thread").status_code, 204)
        self.assertEqual(self.attach(self.gmail, "thread").status_code, 204)
        self.assertEqual(self.attach(self.gmail, "thread", client=self.other).status_code, 409)
        link = CompanySourceLink.objects.get()
        self.assertEqual(self.group("gmail")["linked"][0]["title"], "First meeting")
        self.gmail.items.all().delete()
        self.assertEqual(self.group("gmail")["linked"][0]["url"], "")
        CompanySourceItem.objects.create(connection=self.gmail, provider_id="replacement", metadata=self.mail_metadata)
        self.assertEqual(self.group("gmail")["linked"][0]["link_id"], link.pk)
        self.assertEqual(self.group("gmail")["linked"][0]["title"], "First meeting")
        self.gmail.account_email = "different@example.com"
        self.gmail.save(update_fields=["account_email"])
        self.assertEqual(self.group("gmail")["linked"][0]["title"], "")
        wrong_client = reverse("api-client-source-link", args=[self.other.pk, link.pk])
        self.assertEqual(self.client.delete(wrong_client).status_code, 204)
        self.assertTrue(CompanySourceLink.objects.filter(pk=link.pk).exists())
        self.assertEqual(self.client.delete(reverse("api-client-source-link", args=[self.crm.pk, link.pk])).status_code, 204)
        self.assertFalse(CompanySourceLink.objects.exists())

    def test_drive_unavailability_does_not_hide_the_next_open_action(self):
        self._make_user("crm-owner", "os-owner")
        self.assertEqual(self.attach(self.drive, "document").status_code, 204)
        record = self.group("drive")["linked"][0]
        self.assertEqual(record["mime_type"], "application/pdf")
        self.assertEqual(record["url"], "https://drive.google.com/open?id=document")
        self.assertTrue(self.group("drive")["stale"])
        opportunity = Opportunity.objects.create(
            client=self.crm, product=self.product, party_name="Pilot", next_action="Confirm scope", follow_up_date=date.today(),
        )
        task = Task.objects.create(title="Review scope", external_ref=follow_up_ref(opportunity), due_date=date.today())
        self.drive.sync_error = "authorization_expired"
        self.drive.save(update_fields=["sync_error"])
        payload = self.client.get(self.url).json()
        self.assertEqual(payload["next_action"]["task_id"], task.pk)
        self.assertEqual(self.group("drive")["linked"][0]["title"], "")
        self.assertEqual(self.group("drive")["error"], "authorization_expired")
        task.status = Task.Status.DONE
        task.save(update_fields=["status"])
        self.assertEqual(self.client.get(self.url).json()["next_action"]["title"], "Confirm scope")
