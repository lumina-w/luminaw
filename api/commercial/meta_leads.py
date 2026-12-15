"""Verified Meta Lead Ads intake without storing provider payloads."""

import hashlib
import hmac
import re
from datetime import datetime, timezone
from uuid import uuid4

import httpx
from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import IntegrityError, transaction
from django.utils import timezone as django_timezone

from commercial.exceptions import MetaLeadFailure
from commercial.models import MetaLeadEvent, MetaLeadSource
from os_ui.models import Lead, Product, PublishState

IDENTIFIER = re.compile(r"\A[0-9]{1,64}\Z")
GRAPH_VERSION = re.compile(r"\Av[0-9]{1,3}\.0\Z")
GRAPH_BASE = "https://graph.facebook.com"


def provider_id(value):
    if isinstance(value, int) and not isinstance(value, bool):
        value = str(value)
    return value if isinstance(value, str) and IDENTIFIER.fullmatch(value) else ""


def configured():
    forms = settings.META_LEAD_ADS_FORMS
    return bool(
        settings.META_LEAD_ADS_APP_SECRET
        and settings.META_LEAD_ADS_VERIFY_TOKEN
        and settings.META_LEAD_ADS_PAGE_ID
        and settings.META_LEAD_ADS_ACCESS_TOKEN
        and isinstance(forms, dict)
        and forms
        and GRAPH_VERSION.fullmatch(settings.META_GRAPH_API_VERSION)
        and all(IDENTIFIER.fullmatch(form_id) and isinstance(slug, str) and slug for form_id, slug in forms.items())
    )


def valid_signature(body, signature):
    if not settings.META_LEAD_ADS_APP_SECRET or not re.fullmatch(r"sha256=[0-9a-f]{64}", signature):
        return False
    digest = hmac.new(settings.META_LEAD_ADS_APP_SECRET.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(digest, signature[7:])


def webhook_events(payload):
    if not isinstance(payload, dict) or payload.get("object") != "page":
        raise MetaLeadFailure("invalid_event")
    entries = payload.get("entry")
    if not isinstance(entries, list) or len(entries) > 1000:
        raise MetaLeadFailure("invalid_event")
    for entry in entries:
        if not isinstance(entry, dict) or provider_id(entry.get("id")) != settings.META_LEAD_ADS_PAGE_ID:
            raise MetaLeadFailure("invalid_page")
        changes = entry.get("changes", [])
        if not isinstance(changes, list) or len(changes) > 1000:
            raise MetaLeadFailure("invalid_event")
        for change in changes:
            if not isinstance(change, dict) or change.get("field") != "leadgen":
                continue
            value = change.get("value")
            if not isinstance(value, dict):
                raise MetaLeadFailure("invalid_event")
            lead_id = provider_id(value.get("leadgen_id"))
            form_id = provider_id(value.get("form_id"))
            page_id = provider_id(value.get("page_id", entry["id"]))
            if (not lead_id or not form_id or form_id not in settings.META_LEAD_ADS_FORMS
                or page_id != settings.META_LEAD_ADS_PAGE_ID):
                raise MetaLeadFailure("invalid_event")
            raw_ad_id = value.get("ad_id", "")
            ad_id = provider_id(raw_ad_id) if raw_ad_id else ""
            if raw_ad_id and not ad_id:
                raise MetaLeadFailure("invalid_event")
            yield {"lead_id": lead_id, "form_id": form_id, "ad_id": ad_id}


def fetch_lead(lead_id):
    url = f"{GRAPH_BASE}/{settings.META_GRAPH_API_VERSION}/{lead_id}"
    try:
        response = httpx.get(
            url,
            headers={"Authorization": f"Bearer {settings.META_LEAD_ADS_ACCESS_TOKEN}"},
            params={"fields": "id,created_time,form_id,ad_id,field_data"},
            timeout=10,
            follow_redirects=False,
            trust_env=False,
        )
        response.raise_for_status()
        data = response.json()
    except (httpx.HTTPError, ValueError) as exc:
        raise MetaLeadFailure("provider_unavailable") from exc
    if (not isinstance(data, dict) or provider_id(data.get("id")) != lead_id
        or provider_id(data.get("form_id")) not in settings.META_LEAD_ADS_FORMS
        or not isinstance(data.get("field_data"), list)):
        raise MetaLeadFailure("invalid_provider_response")
    data["form_id"] = provider_id(data["form_id"])
    data["ad_id"] = provider_id(data.get("ad_id", ""))
    return data


def field_values(field_data):
    fields = {}
    for item in field_data[:100]:
        if not isinstance(item, dict) or not isinstance(item.get("name"), str):
            continue
        values = item.get("values")
        if isinstance(values, list) and values and isinstance(values[0], str):
            fields[item["name"].strip().casefold()] = values[0].strip()[:1000]
    return fields


def received_at(value):
    if isinstance(value, str):
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is not None:
                return parsed.astimezone(timezone.utc)
        except ValueError:
            pass
    return django_timezone.now()


def save_lead(event, data):
    page_id = settings.META_LEAD_ADS_PAGE_ID
    existing = MetaLeadSource.objects.filter(page_id=page_id, provider_lead_id=event["lead_id"]).first()
    if existing:
        return existing.lead, False

    fields = field_values(data["field_data"])
    email = fields.get("email", "").casefold()
    if email:
        try:
            validate_email(email)
        except ValidationError:
            email = ""
    name = " ".join(filter(None, (fields.get("first_name", ""), fields.get("last_name", ""))))
    name = (name or fields.get("full_name") or fields.get("name") or fields.get("company_name") or f"Meta lead {event['lead_id'][-8:]}")[:200]
    form_id = data["form_id"]
    product_slug = settings.META_LEAD_ADS_FORMS[form_id]
    product = Product.objects.filter(slug=product_slug, state=PublishState.ACTIVE).first()
    if product is None:
        raise MetaLeadFailure("form_product_unavailable")

    try:
        with transaction.atomic():
            lead = Lead.objects.create(
                submission_id=uuid4(),
                name=name,
                email=email,
                company=fields.get("company_name", "")[:200],
                phone=(fields.get("phone_number") or fields.get("phone", ""))[:50],
                product=product,
                form_type="meta_lead_ads",
                source="meta-lead-ads",
                locale="es",
                message="",
                consent_at=None,
                consent_version="",
            )
            MetaLeadSource.objects.create(
                page_id=page_id,
                provider_lead_id=event["lead_id"],
                form_id=form_id,
                ad_id=event["ad_id"] or data.get("ad_id", ""),
                lead=lead,
                received_at=received_at(data.get("created_time")),
            )
            return lead, True
    except IntegrityError:
        existing = MetaLeadSource.objects.filter(page_id=page_id, provider_lead_id=event["lead_id"]).select_related("lead").first()
        if existing:
            return existing.lead, False
        raise


def receive(payload):
    from commercial.tasks import queue_meta_lead

    for event in webhook_events(payload):
        if MetaLeadSource.objects.filter(page_id=settings.META_LEAD_ADS_PAGE_ID, provider_lead_id=event["lead_id"]).exists():
            continue
        with transaction.atomic():
            queued, created = MetaLeadEvent.objects.get_or_create(
                page_id=settings.META_LEAD_ADS_PAGE_ID,
                provider_lead_id=event["lead_id"],
                defaults={"form_id": event["form_id"], "ad_id": event["ad_id"]},
            )
            if not created and queued.form_id != event["form_id"]:
                raise MetaLeadFailure("form_mismatch")
            if created and queued.processed_at is None:
                queue_meta_lead(queued.pk)


def process_event(event_id):
    with transaction.atomic():
        event = MetaLeadEvent.objects.select_for_update().filter(pk=event_id).first()
        if event is None or event.processed_at is not None:
            return
        source = MetaLeadSource.objects.filter(page_id=event.page_id, provider_lead_id=event.provider_lead_id).first()
        if source is None:
            data = fetch_lead(event.provider_lead_id)
            if data["form_id"] != event.form_id:
                raise MetaLeadFailure("form_mismatch")
            save_lead({"lead_id": event.provider_lead_id, "form_id": event.form_id, "ad_id": event.ad_id}, data)
        event.processed_at = django_timezone.now()
        event.save(update_fields=["processed_at"])
