"""Owner-only company source links and contact review."""

from django.db import transaction
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.authentication import SessionAuthentication
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from api.permissions import IsOwner
from commercial import client_sources
from commercial.models import CompanyConnection, CompanyContactVerification, CompanySourceLink
from governance import audit
from governance.models import ChangeRecord
from os_ui.models import Client, Contact


class SourceRecordSerializer(serializers.Serializer):
    object_id = serializers.CharField()
    title = serializers.CharField()
    activity = serializers.DateTimeField(allow_null=True)
    participants = serializers.ListField(child=serializers.EmailField())
    mime_type = serializers.CharField()
    archived = serializers.BooleanField()
    url = serializers.URLField()
    match = serializers.CharField()
    link_id = serializers.IntegerField(allow_null=True)


class SourceGroupSerializer(serializers.Serializer):
    provider = serializers.CharField()
    account = serializers.CharField()
    status = serializers.CharField()
    error = serializers.CharField()
    stale = serializers.BooleanField()
    linked = SourceRecordSerializer(many=True)
    candidates = SourceRecordSerializer(many=True)
    more = serializers.BooleanField()


class VerifiedContactSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    email = serializers.EmailField()
    verified = serializers.BooleanField()


class NextActionSerializer(serializers.Serializer):
    title = serializers.CharField()
    due_date = serializers.DateField(allow_null=True)
    task_id = serializers.IntegerField(allow_null=True)


class ClientSourcesSerializer(serializers.Serializer):
    sources = SourceGroupSerializer(many=True)
    contacts = VerifiedContactSerializer(many=True)
    next_action = NextActionSerializer(allow_null=True)


class SourceAssociationSerializer(serializers.Serializer):
    provider = serializers.ChoiceField(choices=CompanyConnection.Provider.choices)
    account = serializers.EmailField()
    object_id = serializers.RegexField(r"\A[A-Za-z0-9_-]+\Z", max_length=255)


class SourceSearchSerializer(serializers.Serializer):
    query = serializers.CharField(max_length=255, allow_blank=True)


class ContactReviewSerializer(serializers.Serializer):
    email = serializers.EmailField()


class OwnerCompanyView(APIView):
    authentication_classes = [SessionAuthentication]
    permission_classes = [IsOwner]

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response["Cache-Control"] = "no-store"
        return response


def read_client_sources(client, query=""):
    contacts = []
    for contact in client.contacts.exclude(email="").select_related("company_source_verification"):
        verified = getattr(contact, "company_source_verification", None)
        contacts.append({
            "id": contact.pk, "name": contact.name, "email": contact.email,
            "verified": verified is not None and verified.email.casefold() == contact.email.casefold(),
        })
    return Response(ClientSourcesSerializer({
        "sources": client_sources.source_records_for_client(client, query),
        "contacts": contacts,
        "next_action": client_sources.next_action(client),
    }).data)


class ClientSourcesSearchView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], request=SourceSearchSerializer, responses=ClientSourcesSerializer)
    def post(self, request, client_id):
        client = get_object_or_404(Client, pk=client_id)
        serializer = SourceSearchSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return read_client_sources(client, serializer.validated_data["query"].casefold())


class ClientSourcesView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], responses=ClientSourcesSerializer)
    def get(self, request, client_id):
        return read_client_sources(get_object_or_404(Client, pk=client_id))

    @extend_schema(tags=["commercial"], request=SourceAssociationSerializer, responses={204: None, 409: None})
    @transaction.atomic
    def post(self, request, client_id):
        client = get_object_or_404(Client, pk=client_id)
        serializer = SourceAssociationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        connection = get_object_or_404(CompanyConnection.objects.select_for_update(), provider=data["provider"])
        account_email = connection.account_email.casefold()
        if data["account"].casefold() != account_email or not client_sources.available(connection):
            return Response({"code": "source_unavailable"}, status=409)
        item_filter = (
            {"metadata__thread_id": data["object_id"]} if connection.provider == CompanyConnection.Provider.GMAIL
            else {"provider_id": data["object_id"]}
        )
        if not connection.items.filter(**item_filter).exists():
            return Response({"code": "source_unavailable"}, status=409)
        link, created = CompanySourceLink.objects.get_or_create(
            provider=connection.provider, account_email=account_email, object_id=data["object_id"],
            defaults={"client": client},
        )
        if link.client_id != client.pk:
            return Response({"code": "source_already_linked"}, status=409)
        if created:
            audit.record(request.user, ChangeRecord.Action.CREATE, "company-source-links", instance=link, after={"client": client.pk})
        return Response(status=204)


class ClientSourceLinkView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], responses={204: None})
    @transaction.atomic
    def delete(self, request, client_id, link_id):
        link = CompanySourceLink.objects.select_for_update().filter(client_id=client_id, pk=link_id).first()
        if link is not None:
            audit.record(
                request.user, ChangeRecord.Action.DELETE, "company-source-links",
                instance=link, before={"client": client_id},
            )
            link.delete()
        return Response(status=204)


class ClientSourceContactView(OwnerCompanyView):
    @extend_schema(tags=["commercial"], request=ContactReviewSerializer, responses={204: None})
    @transaction.atomic
    def put(self, request, client_id, contact_id):
        contact = get_object_or_404(Contact.objects.select_for_update(), client_id=client_id, pk=contact_id)
        serializer = ContactReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if contact.email.casefold() != serializer.validated_data["email"].casefold():
            raise ValidationError({"email": "The contact email has changed. Refresh the client record."})
        current = contact.email.casefold()
        review, created = CompanyContactVerification.objects.get_or_create(contact=contact, defaults={"email": current})
        if created or review.email != current:
            if not created:
                review.email = current
                review.save(update_fields=["email"])
            audit.record(
                request.user, ChangeRecord.Action.CREATE if created else ChangeRecord.Action.UPDATE,
                "company-contact-verifications", instance=review, after={"contact": contact.pk},
            )
        return Response(status=204)

    @extend_schema(tags=["commercial"], responses={204: None})
    @transaction.atomic
    def delete(self, request, client_id, contact_id):
        contact = get_object_or_404(Contact.objects.select_for_update(), client_id=client_id, pk=contact_id)
        review = CompanyContactVerification.objects.filter(contact=contact).first()
        if review is not None:
            audit.record(
                request.user, ChangeRecord.Action.DELETE, "company-contact-verifications",
                instance=review, before={"contact": contact.pk},
            )
            review.delete()
        return Response(status=204)
