from typing import TypedDict, NotRequired


class UserPermissions:
    """
    Enum representing the different permissions a user can have.
    These permissions are used to control access to various actions in the application.
    """

    # Listings
    CAN_CREATE_LISTINGS = "can_create_listings"
    CAN_VIEW_LISTINGS = "can_view_listings"
    CAN_EDIT_OWN_LISTINGS = "can_edit_own_listings"
    CAN_DELETE_OWN_LISTINGS = "can_delete_own_listings"

    # Properties
    CAN_CREATE_PROPERTIES = "can_create_properties"
    CAN_EDIT_PROPERTIES = "can_edit_properties"
    CAN_DELETE_PROPERTIES = "can_delete_properties"

    # Offices
    CAN_CREATE_OFFICES = "can_create_offices"
    CAN_VIEW_OFFICES = "can_view_offices"
    CAN_EDIT_OWN_OFFICES = "can_edit_own_offices"
    CAN_DELETE_OWN_OFFICES = "can_delete_own_offices"

    # Agents
    CAN_MANAGE_AGENTS = "can_manage_agents"

    # Brokers
    CAN_VIEW_BROKERS = "can_view_brokers"

    @staticmethod
    def choices():
        return (
            (UserPermissions.CAN_CREATE_LISTINGS, "Create Listings"),
            (UserPermissions.CAN_VIEW_LISTINGS, "View Listings"),
            (UserPermissions.CAN_EDIT_OWN_LISTINGS, "Edit Own Listings"),
            (UserPermissions.CAN_DELETE_OWN_LISTINGS, "Delete Own Listings"),
            (UserPermissions.CAN_CREATE_PROPERTIES, "Create Properties"),
            (UserPermissions.CAN_EDIT_PROPERTIES, "Edit Properties"),
            (UserPermissions.CAN_DELETE_PROPERTIES, "Delete Properties"),
            (UserPermissions.CAN_CREATE_OFFICES, "Create Offices"),
            (UserPermissions.CAN_VIEW_OFFICES, "View Offices"),
            (UserPermissions.CAN_EDIT_OWN_OFFICES, "Edit Own Offices"),
            (UserPermissions.CAN_DELETE_OWN_OFFICES, "Delete Own Offices"),
            (UserPermissions.CAN_MANAGE_AGENTS, "Manage Agents"),
            (UserPermissions.CAN_VIEW_BROKERS, "View Brokers"),
        )


class UserPermissionsPayload(TypedDict):
    """
    A dictionary representing the permissions payload associated with a user.
    This payload is sent via serializers to the frontend to determine what actions a user can perform.
    """

    # Listings
    can_create_listings: NotRequired[bool]
    can_view_listings: NotRequired[bool]
    can_edit_own_listings: NotRequired[bool]
    can_delete_own_listings: NotRequired[bool]

    # Properties
    can_create_properties: NotRequired[bool]
    can_edit_properties: NotRequired[bool]
    can_delete_properties: NotRequired[bool]

    # Offices
    can_create_offices: NotRequired[bool]
    can_view_offices: NotRequired[bool]
    can_edit_own_offices: NotRequired[bool]
    can_delete_own_offices: NotRequired[bool]

    # Brokers
    can_view_brokers: NotRequired[bool]
