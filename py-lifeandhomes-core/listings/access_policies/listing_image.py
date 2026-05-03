from rest_access_policy import AccessPolicy

from users.types import UserPermissions


class ListingImageAccessPolicy(AccessPolicy):
    statements = [
        {
            "action": ["list", "retrieve"],
            "principal": ["*"],
            "effect": "allow",
            "condition": "can_view_listing"
        },
        {
            "action": ["create", "update", "partial_update", "destroy"],
            "principal": ["is_listing_owner"],
            "effect": "allow"
        }
    ]

    def can_view_listing(self, request, view, action):
        """
        Custom condition to check if the user can view listings.
        """
        return request.user.has_permission(UserPermissions.CAN_VIEW_LISTINGS)

    def is_listing_owner(self, request, view, action):
        """
        Custom condition to check if the user is the owner of the listing image.
        """
        image = view.get_object()
        return image.listing.list_agent == request.user
