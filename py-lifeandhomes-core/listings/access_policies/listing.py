from rest_access_policy import AccessPolicy

from users.types import UserPermissions


class ListingAccessPolicy(AccessPolicy):
    statements = [
        {
            "action": ["list", "retrieve", "showings"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "can_view_listing"
        }
    ]

    def can_view_listing(self, request, view, action):
        """
        Custom condition to check if the user can view listings.
        """
        return request.user.has_permission(UserPermissions.CAN_VIEW_LISTINGS)
