"""Owner-managed configuration for shared company sources."""

import secrets
from datetime import timedelta

import httpx
from django.db import IntegrityError, transaction
from django.http import HttpResponseRedirect
from django.utils import timezone
from django.utils.crypto import salted_hmac
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import mixins, serializers, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.authentication import SessionAuthentication

from api.offline import StaleVersionMixin
from api.permissions import IsOwner
from commercial import company_google as google
from commercial.models import CompanyConnection
from governance import audit
from governance.models import ChangeRecord


class CompanyConnectionSerializer(serializers.ModelSerializer):
    drive_folder_id = serializers.RegexField(r"\A[A-Za-z0-9_-]+\Z", max_length=128, required=False, allow_blank=True)
    status = serializers.ChoiceField(choices=CompanyConnection.Status.choices, read_only=True)
    stale = serializers.SerializerMethodField()

    def get_stale(self, connection) -> bool:
        return connection.last_synced_at is None or connection.last_synced_at < timezone.now() - timedelta(minutes=30)

    class Meta:
        model = CompanyConnection
        fields = [
            "id", "provider", "account_email", "drive_folder_id", "paused", "status", "created_at",
            "updated_at", "authorized", "sync_error", "last_synced_at", "stale",
        ]
        read_only_fields = ["authorized", "sync_error", "last_synced_at"]

    def to_internal_value(self, data):
        if isinstance(data, dict):
            writable = {name for name, field in self.fields.items() if not field.read_only}
            if self.instance is not None:
                writable.discard("provider")
            rejected = sorted(set(data) - writable)
            if rejected:
                raise serializers.ValidationError({field: "This field cannot be set." for field in rejected})
        return super().to_internal_value(data)

    def validate(self, attrs):
        provider = attrs.get("provider") if self.instance is None else self.instance.provider
        previous_folder = self.instance.drive_folder_id if self.instance else ""
        folder_id = attrs.get("drive_folder_id", previous_folder)
        if provider == CompanyConnection.Provider.DRIVE and not folder_id:
            raise serializers.ValidationError({"drive_folder_id": "A company Drive folder ID is required."})
        if provider == CompanyConnection.Provider.GMAIL and folder_id:
            raise serializers.ValidationError({"drive_folder_id": "This field applies to Google Drive only."})
        return attrs


class CompanyConnectionPatchSerializer(CompanyConnectionSerializer):
    class Meta(CompanyConnectionSerializer.Meta):
        fields = [field for field in CompanyConnectionSerializer.Meta.fields if field != "provider"]


class AuthorizationLinkSerializer(serializers.Serializer):
    url = serializers.URLField()


def oauth_digest(session_key, state, purpose):
    return salted_hmac("company-google-" + purpose, session_key + ":" + state, algorithm="sha256").hexdigest()


@extend_schema(tags=["commercial"])
class CompanyConnectionViewSet(
    StaleVersionMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Configure a shared business source before authorizing access to its data."""

    authentication_classes = [SessionAuthentication]
    permission_classes = [IsOwner]
    http_method_names = ["get", "post", "patch", "head", "options"]
    queryset = CompanyConnection.objects.all()
    serializer_class = CompanyConnectionSerializer

    def finalize_response(self, request, response, *args, **kwargs):
        response = super().finalize_response(request, response, *args, **kwargs)
        response["Cache-Control"] = "no-store"
        return response

    def get_queryset(self):
        queryset = super().get_queryset()
        return queryset.select_for_update() if self.action in {"partial_update", "authorize", "revoke"} else queryset

    def perform_create(self, serializer):
        provider = serializer.validated_data["provider"]
        with transaction.atomic():
            try:
                with transaction.atomic():
                    connection = serializer.save()
            except IntegrityError:
                if CompanyConnection.objects.filter(provider=provider).exists():
                    raise serializers.ValidationError({"provider": "A connection already exists for this provider."}) from None
                raise
            audit.record(
                self.request.user, ChangeRecord.Action.CREATE, "company-connections", instance=connection, after=serializer.data
            )

    @extend_schema(
        request=CompanyConnectionPatchSerializer,
        parameters=[OpenApiParameter("X-Base-Version", str, OpenApiParameter.HEADER, description="The last observed updated_at value.")],
    )
    @transaction.atomic
    def partial_update(self, request, *args, **kwargs):
        return super().partial_update(request, *args, **kwargs)

    def perform_update(self, serializer):
        connection = serializer.instance
        if all(getattr(connection, field) == value for field, value in serializer.validated_data.items()):
            return
        before = self.get_serializer(connection).data
        resource_changed = any(
            field in serializer.validated_data and getattr(connection, field) != serializer.validated_data[field]
            for field in ("account_email", "drive_folder_id")
        )
        if resource_changed:
            if connection.authorized:
                raise serializers.ValidationError("Disconnect Google before changing the selected resource.")
            connection.oauth_state = ""
            connection.oauth_expires_at = None
        connection = serializer.save()
        audit.record(
            self.request.user, ChangeRecord.Action.UPDATE, "company-connections", instance=connection, before=before, after=serializer.data
        )


    @extend_schema(request=None, responses=AuthorizationLinkSerializer)
    @action(detail=True, methods=["post"])
    @transaction.atomic
    def authorize(self, request, pk=None):
        connection = self.get_object()
        if connection.authorized and connection.sync_error != "authorization_expired":
            raise serializers.ValidationError("Disconnect Google before changing an active grant.")
        state = secrets.token_urlsafe(32)
        session_key = request.session.session_key
        try:
            url = google.authorization_url(connection, state, oauth_digest(session_key, state, "verifier"))
            google.grant_path(connection.provider)
        except google.GoogleFailure as exc:
            return Response({"code": google.failure_code(exc)}, status=503)
        connection.oauth_state = oauth_digest(session_key, state, "state")
        connection.oauth_expires_at = timezone.now() + timedelta(minutes=10)
        connection.save(update_fields=["oauth_state", "oauth_expires_at"])
        return Response({"url": url}, headers={"Cache-Control": "no-store"})

    @extend_schema(responses={302: None})
    @action(detail=False, methods=["get"], url_path="google-callback")
    @transaction.atomic
    def google_callback(self, request):
        state = request.query_params.get("state", "")
        code = request.query_params.get("code", "")
        session_key = request.session.session_key
        result = "invalid_state"
        if request.method == "GET" and 0 < len(state) <= 64:
            connection = CompanyConnection.objects.select_for_update().filter(
                oauth_state=oauth_digest(session_key, state, "state"), oauth_expires_at__gt=timezone.now(),
            ).first()
            if connection is not None:
                result = self._complete_google(connection, code, oauth_digest(session_key, state, "verifier"))
        response = HttpResponseRedirect("/integrations/sources?company_google=" + result)
        response["Referrer-Policy"] = "no-referrer"
        response["Cache-Control"] = "no-store"
        return response

    def _complete_google(self, connection, code, verifier):
        connection.oauth_state = ""
        connection.oauth_expires_at = None
        connection.save(update_fields=["oauth_state", "oauth_expires_at"])
        if not 0 < len(code) <= 2048:
            return "consent_denied"
        before = self.get_serializer(connection).data
        try:
            with httpx.Client(timeout=10, trust_env=False) as http:
                access, grant = google.exchange(http, connection.provider, code, verifier)
                try:
                    google.verify_source(http, connection, access)
                    google.write_grant(connection.provider, grant)
                except google.GoogleFailure:
                    google.revoke(http, grant)
                    raise
        except google.GoogleFailure as exc:
            return google.failure_code(exc)
        except (AttributeError, KeyError, TypeError, ValueError):
            return "provider_unavailable"
        connection.reset_sync()
        connection.authorized = True
        connection.save()
        self._audit_grant(connection, before)
        return "connected"

    @extend_schema(request=None, responses=CompanyConnectionSerializer)
    @action(detail=True, methods=["post"])
    @transaction.atomic
    def revoke(self, request, pk=None):
        connection = self.get_object()
        before = self.get_serializer(connection).data
        if connection.authorized:
            try:
                grant = google.read_grant(connection.provider)
                if grant:
                    with httpx.Client(timeout=10, trust_env=False) as http:
                        google.revoke(http, grant)
                    google.remove_grant(connection.provider)
            except google.GoogleFailure as exc:
                return Response({"code": google.failure_code(exc)}, status=503)
        connection.reset_sync()
        connection.authorized = False
        connection.oauth_state = ""
        connection.oauth_expires_at = None
        connection.save()
        self._audit_grant(connection, before)
        return Response(self.get_serializer(connection).data)

    def _audit_grant(self, connection, before):
        audit.record(
            self.request.user, ChangeRecord.Action.UPDATE, "company-connections",
            instance=connection, before=before, after=self.get_serializer(connection).data,
        )
