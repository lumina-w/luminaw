"""MFA-verified human Owner access to the commercial inbox."""

from datetime import UTC, datetime
from uuid import uuid4

from django.db import transaction
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.response import Response

from api.client_sources import OwnerCompanyView
from commercial import inbox
from commercial.client_sources import available
from commercial.models import CompanyConnection, GmailLeadSource, WhatsAppContact
from governance.audit import record
from governance.models import ChangeRecord
from os_ui.models import Lead, Product, PublishState, Service


class LeadChoiceSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    title = serializers.CharField()


class SenderSerializer(serializers.Serializer):
    email = serializers.EmailField()
    name = serializers.CharField()
    leads = LeadChoiceSerializer(many=True)


class InboxRowSerializer(serializers.Serializer):
    id = serializers.CharField()
    channel = serializers.CharField()
    title = serializers.CharField()
    contact = serializers.CharField()
    at = serializers.DateTimeField()
    lead_id = serializers.IntegerField(allow_null=True)
    url = serializers.URLField(default="")
    account = serializers.CharField(default="")
    opted_out = serializers.BooleanField(default=False)
    handoff = serializers.BooleanField(default=False)
    stage = serializers.CharField(default="")
    interest = serializers.CharField(default="")
    owner = serializers.CharField(default="")
    next_action = serializers.CharField(default="")
    senders = SenderSerializer(many=True, default=list)
    ad_id = serializers.CharField(default="")


class InboxSerializer(serializers.Serializer):
    gmail_status = serializers.CharField()
    meta_status = serializers.ChoiceField(choices=["configured", "disabled"])
    rows = InboxRowSerializer(many=True)


class GmailLeadInput(serializers.Serializer):
    account = serializers.EmailField()
    thread_id = serializers.RegexField(r"\A[A-Za-z0-9_-]+\Z", max_length=255)
    email = serializers.EmailField()
    lead = serializers.IntegerField(min_value=1, required=False)
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.exclude(state=PublishState.ARCHIVED), required=False)
    service = serializers.PrimaryKeyRelatedField(queryset=Service.objects.exclude(state=PublishState.ARCHIVED), required=False)

    def validate(self, attrs):
        if sum(key in attrs for key in ("lead", "product", "service")) != 1:
            raise serializers.ValidationError("Choose an existing lead or one product or service.")
        return attrs


class LeadLinkSerializer(serializers.Serializer):
    lead = serializers.IntegerField(min_value=1)


class CommercialInboxView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], responses=InboxSerializer)
    def get(self, request):
        return Response(InboxSerializer(inbox.inbox()).data)


class GmailLeadView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], request=GmailLeadInput, responses={200: LeadLinkSerializer, 201: LeadLinkSerializer})
    @transaction.atomic
    def post(self, request):
        serializer = GmailLeadInput(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        connection = get_object_or_404(CompanyConnection.objects.select_for_update(), provider=CompanyConnection.Provider.GMAIL)
        account = connection.account_email.casefold()
        if data["account"].casefold() != account or not available(connection):
            return Response({"code": "source_unavailable"}, status=409)
        thread_id = data["thread_id"]
        previous = GmailLeadSource.objects.select_related("lead").filter(account_email=account, thread_id=thread_id).first()
        email = data["email"].casefold()
        if previous:
            if previous.lead.email.casefold() != email or ("lead" in data and data["lead"] != previous.lead_id):
                return Response({"code": "source_already_linked"}, status=409)
            return Response({"lead": previous.lead_id})
        messages = list(connection.items.filter(metadata__thread_id=thread_id).values_list("metadata", flat=True))
        senders = inbox.external_senders(messages, account)
        if email not in senders:
            return Response({"code": "sender_unavailable"}, status=409)
        existing = Lead.objects.filter(email__iexact=email)
        if "lead" in data:
            lead = get_object_or_404(existing, pk=data["lead"])
            created = False
        else:
            if existing.exists():
                return Response({"code": "choose_existing_lead"}, status=409)
            lead = Lead.objects.create(
                submission_id=uuid4(), form_type=inbox.GMAIL_FORM, source="gmail", name=senders[email], email=email,
                product=data.get("product"), service=data.get("service"),
            )
            record(request.user, ChangeRecord.Action.CREATE, "leads", instance=lead, product_id=lead.product_id)
            created = True
        first_inbound = min(item["timestamp_ms"] for item in messages if email in inbox.external_senders([item], account))
        received = datetime.fromtimestamp(first_inbound / 1000, tz=UTC)
        association = GmailLeadSource.objects.create(
            account_email=account, thread_id=thread_id, lead=lead, received_at=received,
        )
        record(request.user, ChangeRecord.Action.CREATE, "gmail-lead-links", instance=association, after={"lead": lead.pk})
        return Response({"lead": lead.pk}, status=201 if created else 200)


class WhatsAppLeadView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], request=LeadLinkSerializer, responses=LeadLinkSerializer)
    @transaction.atomic
    def post(self, request, pk):
        serializer = LeadLinkSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contact = get_object_or_404(WhatsAppContact.objects.select_for_update(), pk=pk)
        lead = get_object_or_404(Lead, pk=serializer.validated_data["lead"])
        if contact.lead_id is not None:
            if contact.lead_id != lead.pk:
                return Response({"code": "source_already_linked"}, status=409)
            return Response({"lead": lead.pk})
        contact.lead = lead
        contact.save(update_fields=["lead", "updated_at"])
        record(request.user, ChangeRecord.Action.UPDATE, "whatsapp-lead-links", object_id=contact.pk, after={"lead": lead.pk})
        return Response({"lead": lead.pk})
