from unittest.mock import patch
from uuid import uuid4

from django.urls import reverse
from django.utils import timezone

from api.tests import APITestCaseBase
from commercial import outreach
from commercial.models import CompanyConnection, CompanySourceItem, GmailLeadSource, WhatsAppContact
from os_ui.models import Lead


class CommercialInboxTests(APITestCaseBase):
    def setUp(self):
        super().setUp()
        self.url = reverse("api-commercial-inbox")
        self.adopt_url = reverse("api-commercial-inbox-gmail-lead")
        self.account = "inbox@example.com"
        self.gmail = CompanyConnection.objects.create(provider="gmail", account_email=self.account, authorized=True)
        self.inbound_at = int(timezone.now().timestamp()) * 1000
        for provider_id, address, timestamp, outgoing in (
            ("outgoing", self.account, self.inbound_at - 1000, True),
            ("alias", "alias@example.com", self.inbound_at - 1000, True),
            ("incoming", "Sender <sender@example.com>", self.inbound_at, False),
        ):
            CompanySourceItem.objects.create(
                connection=self.gmail, provider_id=provider_id, metadata={
                    "thread_id": "thread-1", "archived": False, "timestamp_ms": timestamp, "outgoing": outgoing,
                    "headers": {"subject": "Callback request", "from": address, "to": self.account},
                },
            )
        self.form = Lead.objects.create(
            submission_id=uuid4(), name="Web submission", email="visitor@example.net",
            product=self.product, form_type="waitlist", consent_at=timezone.now(), consent_version="v1",
        )
        self.contact = WhatsAppContact.objects.create(
            wa_id="573001110022", profile_name="WhatsApp inquiry", opted_out_at=timezone.now(), human_takeover=True,
        )

    def adopt(self, **kwargs):
        return self.client.post(self.adopt_url, {
            "account": self.account, "thread_id": "thread-1", "email": "sender@example.com", **kwargs,
        }, content_type="application/json")

    def test_inbox_unifies_existing_channels_and_is_available_only_to_human_mfa_owner(self):
        self._make_user("commercial-collaborator", "os-commercial")
        self.assertEqual(self.client.get(self.url).status_code, 403)
        self.assertEqual(self.adopt(product=self.product.pk).status_code, 403)
        self._make_user("inbox-owner", "os-owner")
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, 200, response.content)
        self.assertEqual(response["Cache-Control"], "no-store")
        rows = {row["channel"]: row for row in response.json()["rows"]}
        self.assertEqual(rows["web"]["lead_id"], self.form.pk)
        self.assertEqual(rows["gmail"]["senders"][0]["email"], "sender@example.com")
        self.assertEqual(len(rows["gmail"]["senders"]), 1)
        self.assertTrue(rows["whatsapp"]["opted_out"])
        self.assertTrue(rows["whatsapp"]["handoff"])
        self.assertIsNone(rows["gmail"]["lead_id"])

    def test_gmail_creation_is_idempotent_and_does_not_grant_consent(self):
        self._make_user("inbox-owner", "os-owner")
        self.assertEqual(self.adopt(product=self.product.pk, email="unrelated@example.net").status_code, 409)
        response = self.adopt(product=self.product.pk)
        self.assertEqual(response.status_code, 201, response.content)
        lead = Lead.objects.get(pk=response.json()["lead"])
        self.assertEqual(lead.email, "sender@example.com")
        self.assertIsNone(lead.consent_at)
        self.assertEqual(lead.consent_version, "")
        self.assertEqual(lead.message, "")
        self.assertEqual(int(lead.gmail_sources.get().received_at.timestamp()) * 1000, self.inbound_at)
        replay = self.adopt(product=self.product.pk)
        self.assertEqual(replay.json(), response.json())
        self.assertEqual(GmailLeadSource.objects.count(), 1)
        with patch("commercial.outreach.agent", return_value=object()), patch("commercial.outreach.claude.ask") as ask:
            self.assertIsNone(outreach.first_touch(lead.pk))
            ask.assert_not_called()

    def test_matching_gmail_leads_require_an_explicit_choice(self):
        self._make_user("inbox-owner", "os-owner")
        self.form.email = "Sender@example.com"
        self.form.save(update_fields=["email"])
        another = Lead.objects.create(
            submission_id=uuid4(), name="Similar record", email="sender@example.com", product=self.product,
        )
        self.assertEqual(self.adopt(product=self.product.pk).json()["code"], "choose_existing_lead")
        self.assertFalse(GmailLeadSource.objects.exists())
        self.assertEqual(self.adopt(lead=another.pk).json()["lead"], another.pk)
        self.assertEqual(self.adopt(lead=self.form.pk).json()["code"], "source_already_linked")
        self.gmail.authorized = False
        self.gmail.save(update_fields=["authorized"])
        self.assertNotIn("gmail", {row["channel"] for row in self.client.get(self.url).json()["rows"]})
        self.assertEqual(GmailLeadSource.objects.get().lead_id, another.pk)

    def test_whatsapp_link_preserves_bird_contact_state_and_rejects_reassignment(self):
        self._make_user("inbox-owner", "os-owner")
        path = reverse("api-commercial-inbox-whatsapp-lead", args=[self.contact.pk])
        body = {"lead": self.form.pk}
        for _ in range(2):
            response = self.client.post(path, body, content_type="application/json")
            self.assertEqual(response.json(), body)
        self.contact.refresh_from_db()
        self.assertTrue(self.contact.human_takeover)
        self.assertIsNotNone(self.contact.opted_out_at)
        alternative = Lead.objects.create(submission_id=uuid4(), name="Other", email="other@example.com", product=self.product)
        response = self.client.post(path, {"lead": alternative.pk}, content_type="application/json")
        self.assertEqual(response.status_code, 409)
        row = next(row for row in self.client.get(self.url).json()["rows"] if row["channel"] == "whatsapp")
        self.assertEqual(row["lead_id"], self.form.pk)
