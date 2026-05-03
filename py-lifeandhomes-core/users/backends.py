from django.contrib.auth import get_user_model
from django.contrib.auth.backends import ModelBackend
from django.core.exceptions import ValidationError

from users.models import CustomUser

User = get_user_model()


class LockoutModelBackend(ModelBackend):
    """
    Custom authentication backend that implements account lockout when too many failed login attempts occur.
    """
    def authenticate(self, request, email=None, password=None, **kwargs):
        if email is None or password is None:
            return None

        try:
            user: CustomUser = User.objects.get(email=email)

            # Check if account is locked
            if user.is_locked:
                raise ValidationError("Account is locked due to too many failed login attempts. Please try again later.")

            if user.check_password(password):
                # Successful login, reset failed attempts
                user.reset_failed_attempts()
                return user
            else:
                # Failed login attempt
                user.increment_failed_attempts()
                if user.is_locked:
                    raise ValidationError("Account is now locked due to too many failed login attempts. Please try again later.")
                return None

        except User.DoesNotExist:
            return None
