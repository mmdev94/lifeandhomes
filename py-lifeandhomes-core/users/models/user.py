from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone

from utils.models import CommonFieldsModel


class CustomUser(CommonFieldsModel, AbstractUser):
    # Account lockout fields
    failed_login_attempts = models.PositiveIntegerField(default=0)
    locked_until = models.DateTimeField(null=True, blank=True)

    # Role and permission fields
    role = models.ForeignKey('users.Role', null=True, blank=True, related_name='users', on_delete=models.SET_NULL)
    permission = models.ForeignKey('users.Permission', null=True, blank=True, related_name='users', on_delete=models.SET_NULL)

    # Stripe fields
    stripe_customer = models.ForeignKey('djstripe.Customer', null=True, blank=True, related_name='users', on_delete=models.SET_NULL)

    def __str__(self):
        return self.email

    def increment_failed_attempts(self):
        self.failed_login_attempts += 1
        if self.failed_login_attempts > settings.MAX_FAILED_LOGIN_ATTEMPTS:
            self.locked_until = timezone.now() + settings.LOCKOUT_DURATION
        self.save()

    def reset_failed_attempts(self):
        self.failed_login_attempts = 0
        self.locked_until = None
        self.save()

    @property
    def is_locked(self):
        if self.locked_until is None:
            return False
        return timezone.now() <= self.locked_until

    def has_permission(self, permission: str) -> bool:
        """
        Checks if the user has the specified permission.
        """
        permission_object = self.permission

        if not permission_object:
            return False

        return permission in permission_object.permissions

    @property
    def is_broker(self) -> bool:
        """
        Returns True if the user is a broker, False otherwise.
        """
        return self.role and self.role.name == 'Broker'

    @property
    def is_admin(self) -> bool:
        """
        Returns True if the user is an admin, False otherwise.
        """
        return self.role and self.role.name == 'Admin'

    def get_broker_profile(self):
        """
        Returns the broker profile associated with this user.
        """
        if not self.is_broker:
            return None
        return getattr(self, 'broker_profile', None)
