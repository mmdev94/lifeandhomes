from django.contrib.auth import get_user_model
from rest_framework import serializers

from subscriptions.stripe_service import StripeService
from users.models import CustomUser
from users.types import UserPermissionsPayload


class CustomUserSerializer(serializers.ModelSerializer):
    """
    Serializer for the CustomUser model.
    """

    class Meta:
        model = get_user_model()
        fields = ("uuid", "email", "is_active", "is_staff")
        read_only_fields = (
            "uuid",
            "is_active",
            "is_staff",
        )  # Make these fields read-only


class CurrentUserSerializer(serializers.ModelSerializer):
    """
    Serializer for the currently authenticated user.
    """

    role = serializers.SerializerMethodField()
    permissions = serializers.SerializerMethodField()
    customer_portal_url = serializers.SerializerMethodField()

    class Meta:
        model = get_user_model()
        fields = ("uuid", "email", "role", "is_active", "is_staff", "permissions", "customer_portal_url")
        read_only_fields = (
            "uuid",
            "email",
            "role",
            "is_active",
            "is_staff",
            "permissions",
        )

    def get_role(self, user: CustomUser) -> str | None:
        return user.role.name if user.role else None

    def get_permissions(self, user: CustomUser) -> UserPermissionsPayload:
        permission = user.permission

        if permission:
            return permission.get_permissions_dict()
        return UserPermissionsPayload()

    def get_customer_portal_url(self, user: CustomUser) -> str:
        service = StripeService()

        return service.create_portal_session(
            user=user,

            # TODO: Replace with actual return URL in production
            return_url='http://localhost:8000'
        ).url


class AdminUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = (
            "uuid",
            "first_name",
            "last_name",
            "email",
            "is_active",
            "is_staff",
            "role",
            "permission",
        )
