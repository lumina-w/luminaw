"""Owner-managed configuration for shared company sources."""

from django.db import IntegrityError, transaction
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import mixins, serializers, viewsets
from rest_framework.authentication import SessionAuthentication

from api.offline import StaleVersionMixin
from api.permissions import IsOwner
from commercial.models import CompanyConnection
from governance import audit
from governance.models import ChangeRecord


class CompanyConnectionSerializer(serializers.ModelSerializer):
    drive_folder_id = serializers.RegexField(r"\A[A-Za-z0-9_-]+\Z", max_length=128, required=False, allow_blank=True)
    status = serializers.ChoiceField(choices=CompanyConnection.Status.choices, read_only=True)

    class Meta:
        model = CompanyConnection
        fields = ["id", "provider", "account_email", "drive_folder_id", "paused", "status", "created_at", "updated_at"]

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
        fields = ["id", "account_email", "drive_folder_id", "paused", "status", "created_at", "updated_at"]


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

    def get_queryset(self):
        queryset = super().get_queryset()
        return queryset.select_for_update() if self.action == "partial_update" else queryset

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
        connection = serializer.save()
        audit.record(
            self.request.user, ChangeRecord.Action.UPDATE, "company-connections", instance=connection, before=before, after=serializer.data
        )
