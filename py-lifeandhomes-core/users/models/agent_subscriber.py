from users.types import UserPermissions


# TODO: Make into a model once we have the schema
class AgentSubscriber:
    # user = models.OneToOneField(settings.AUTH_USER_MODEL, related_name='agent_subscriber', on_delete=models.CASCADE)

    # Keep this as a class variable
    permissions = {
        UserPermissions.CAN_VIEW_LISTINGS: True,
        UserPermissions.CAN_EDIT_OWN_LISTINGS: True,
        UserPermissions.CAN_DELETE_OWN_LISTINGS: True
    }
