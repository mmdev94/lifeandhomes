from rest_access_policy import AccessPolicy

from users.types import UserPermissions


class OfficeAccessPolicy(AccessPolicy):
    statements = [
        {
            "action": ["list", "retrieve"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "can_view_office"
        },
        {
            "action": ["create"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "can_create_office"
        },
        {
            "action": ["update", "partial_update", "destroy"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "is_owner"
        }
    ]

    def can_view_office(self, request, view, action):
        """
        Custom condition to check if the user can view listings.
        """
        return request.user.has_permission(UserPermissions.CAN_VIEW_OFFICES)

    def can_create_office(self, request, view, action):
        """
        Custom condition to check if the user can create offices.
        """
        return request.user.has_permission(UserPermissions.CAN_CREATE_OFFICES)

    def is_owner(self, request, view, action):
        """
        Custom condition to check if the user is the owner of the office.
        """
        office = view.get_object()
        broker_profile = getattr(request.user, 'broker_profile', None)
        return bool(broker_profile and office.broker == broker_profile)


class BrokerAccessPolicy(AccessPolicy):
    statements = [
        {
            "action": ["list", "retrieve"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "can_view_brokers"
        },
        {
            "action": ["update", "partial_update", "destroy"],
            "principal": "*",
            "effect": "allow",
            "condition": "is_owner"
        }
    ]

    def can_view_brokers(self, request, view, action):
        """
        Custom condition to check if the user can view listings.
        """
        return request.user.has_permission(UserPermissions.CAN_VIEW_BROKERS)

    def is_owner(self, request, view, action):
        """
        Custom condition to check if the user is the owner of the broker profile.
        """
        broker_profile = view.get_object()

        return all((
            request.user.is_broker,
            broker_profile,
            request.user.get_broker_profile() == broker_profile,
        ))
