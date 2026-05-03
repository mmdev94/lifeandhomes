from django.contrib.postgres.fields import ArrayField
from django.db import models

from users.types import UserPermissionsPayload
from utils.models import CommonFieldsModel


class Permission(CommonFieldsModel):
    """
    Represents a permission that can be assigned to a user.
    """
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    permissions = ArrayField(base_field=models.CharField(max_length=100), blank=True, default=list)

    stripe_product = models.ForeignKey(
        'djstripe.Product',
        null=True,
        related_name='permissions',
        on_delete=models.SET_NULL
    )

    def __str__(self):
        return self.name

    def get_permissions_dict(self) -> UserPermissionsPayload:
        return UserPermissionsPayload(**{permission: True for permission in self.permissions})
