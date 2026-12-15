"""Owner review across the existing web, WhatsApp, and Gmail intake records."""

from collections import defaultdict
from email.utils import getaddresses

from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db.models import F, Max
from django.db.models.functions import Lower

from commercial.client_sources import available, gmail_record
from commercial.meta_leads import configured as meta_leads_configured
from commercial.models import CompanyConnection, GmailLeadSource, MetaLeadSource, WhatsAppContact
from commercial.services import follow_up_ref
from os_ui.models import Lead, Opportunity
from work.models import Task

LIMIT = 50
GMAIL_FORM = "gmail"


def gmail_messages(connection):
    threads = defaultdict(list)
    for message in connection.items.values_list("metadata", flat=True).iterator():
        threads[message["thread_id"]].append(message)
    return threads


def external_senders(messages, account):
    senders = {}
    for message in messages:
        if message.get("outgoing"):
            continue
        for name, email in getaddresses([message["headers"].get("from", "")]):
            email = email.casefold()
            if email == account or len(email) > 254:
                continue
            try:
                validate_email(email)
            except ValidationError:
                continue
            senders.setdefault(email, name.strip()[:200] or email[:200])
    return senders


def web_rows():
    for lead in Lead.objects.filter(form_type__in=["contact", "waitlist"]).order_by("-consent_at", "-pk")[:LIMIT]:
        yield {
            "id": str(lead.pk), "channel": "web", "title": lead.company or lead.name,
            "contact": lead.email, "at": lead.consent_at or lead.created_at, "lead_id": lead.pk,
        }


def whatsapp_rows():
    contacts = WhatsAppContact.objects.annotate(last=Max("messages__created_at")).order_by(
        F("last").desc(nulls_last=True), "-pk",
    )[:LIMIT]
    for contact in contacts:
        yield {
            "id": str(contact.pk), "channel": "whatsapp", "title": str(contact),
            "contact": contact.company, "at": contact.last or contact.created_at, "lead_id": contact.lead_id,
            "handoff": contact.human_takeover, "opted_out": contact.opted_out_at is not None,
        }


def meta_rows():
    sources = MetaLeadSource.objects.select_related("lead").order_by("-received_at", "-pk")[:LIMIT]
    for source in sources:
        lead = source.lead
        yield {
            "id": str(source.pk), "channel": "meta", "title": lead.company or lead.name,
            "contact": lead.email, "at": source.received_at, "lead_id": lead.pk,
            "ad_id": source.ad_id,
        }


def gmail_rows(connection):
    account = connection.account_email.casefold()
    links = {entry.thread_id: entry for entry in GmailLeadSource.objects.filter(account_email=account)}
    candidates = []
    for thread_id, messages in gmail_messages(connection).items():
        senders = external_senders(messages, account)
        if not senders:
            continue
        summary = gmail_record(thread_id, messages, account, {})
        candidates.append((summary, senders))
    candidates.sort(key=lambda entry: (entry[0]["activity"], entry[0]["object_id"]), reverse=True)
    candidates = candidates[:LIMIT]
    emails = {email for _, senders in candidates for email in senders}
    matches = defaultdict(list)
    for lead in Lead.objects.annotate(address=Lower("email")).filter(address__in=emails).values("id", "address", "company", "name"):
        matches[lead["address"]].append({"id": lead["id"], "title": lead["company"] or lead["name"]})
    for summary, senders in candidates:
        thread_id = summary["object_id"]
        link = links.get(thread_id)
        yield {
            "id": thread_id, "channel": "gmail", "title": summary["title"], "contact": "",
            "at": summary["activity"], "lead_id": link.lead_id if link else None,
            "url": summary["url"], "account": account,
            "senders": [
                {"email": email, "name": name, "leads": matches[email]}
                for email, name in sorted(senders.items())
            ],
        }


def row_context(rows):
    ids = {row["lead_id"] for row in rows if row["lead_id"]}
    leads = Lead.objects.filter(pk__in=ids).select_related(
        "product", "service", "opportunity__owner",
    ).in_bulk()
    opportunities = {
        follow_up_ref(lead.opportunity): lead.opportunity_id
        for lead in leads.values()
        if lead.opportunity_id and lead.opportunity.stage not in (Opportunity.Stage.WON, Opportunity.Stage.LOST)
    }
    tasks = {}
    for task in Task.objects.filter(status__in=Task.OPEN, external_ref__in=opportunities).order_by(
        F("due_date").asc(nulls_last=True), "pk",
    ):
        tasks.setdefault(opportunities[task.external_ref], task.title)
    for row in rows:
        lead = leads.get(row["lead_id"])
        if lead is None:
            continue
        row["stage"] = lead.stage
        row["interest"] = lead.product.name if lead.product_id else lead.service.name
        if lead.opportunity_id:
            owner = lead.opportunity.owner
            row["owner"] = (owner.get_full_name() or owner.get_username()) if owner else ""
            if lead.opportunity.stage not in (Opportunity.Stage.WON, Opportunity.Stage.LOST):
                row["next_action"] = tasks.get(lead.opportunity_id) or lead.opportunity.next_action


def inbox():
    connection = CompanyConnection.objects.filter(provider=CompanyConnection.Provider.GMAIL).first()
    rows = [*web_rows(), *whatsapp_rows(), *meta_rows()]
    if connection and available(connection):
        rows.extend(gmail_rows(connection))
    row_context(rows)
    rows.sort(key=lambda row: (row["at"], row["channel"], row["id"]), reverse=True)
    return {
        "gmail_status": connection.status if connection else "unregistered",
        "meta_status": "configured" if meta_leads_configured() else "disabled",
        "rows": rows,
    }
