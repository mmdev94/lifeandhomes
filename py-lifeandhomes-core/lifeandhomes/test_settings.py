from lifeandhomes.settings import *  # Import all settings from the main settings file

# Override database settings for tests
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": "postgres",
        "USER": "postgres",
        "PASSWORD": "postgres",
        "HOST": "localhost",
        "PORT": "5432",
        "ATOMIC_REQUESTS": False,
    }
}

# Monkey patch the make_view_atomic method to handle missing ATOMIC_REQUESTS
from django.db import connections
from django.core.handlers.base import BaseHandler

original_make_view_atomic = BaseHandler.make_view_atomic


def patched_make_view_atomic(self, view):
    non_atomic_requests = getattr(view, "_non_atomic_requests", set())
    for alias, settings_dict in connections.settings.items():
        settings_dict.setdefault("ATOMIC_REQUESTS", False)
    return original_make_view_atomic(self, view)


BaseHandler.make_view_atomic = patched_make_view_atomic

# Use in-memory email backend for tests
EMAIL_BACKEND = "django.core.mail.backends.locmem.EmailBackend"

# Make email verification optional for testing
ACCOUNT_EMAIL_VERIFICATION = (
    "optional"  # Change from 'mandatory' to 'optional' for testing
)
ACCOUNT_EMAIL_REQUIRED = True


# Define a custom password reset URL generator
def custom_password_reset_url_generator(request, user, temp_key):
    """Generate a password reset URL that points to our frontend."""
    # Use the HEADLESS_FRONTEND_URLS setting to get the URL pattern
    reset_url = HEADLESS_FRONTEND_URLS.get("account_reset_password_from_key")
    if reset_url:
        # Format the URL with the key
        return reset_url.format(key=temp_key)
    # Fallback to a default URL if not configured
    return f"https://app.project.org/account/password/reset/key/{temp_key}"


# Update REST_AUTH configuration for password reset
REST_AUTH = {
    "USE_JWT": False,
    "TOKEN_MODEL": None,
    "TOKEN_SERIALIZER": None,
    "JWT_AUTH_COOKIE": "jwt-auth",
    "JWT_AUTH_REFRESH_COOKIE": "refresh-token",
    "USER_DETAILS_SERIALIZER": "users.serializers.CustomUserSerializer",
    "PASSWORD_RESET_USE_SITES_DOMAIN": False,
    "PASSWORD_RESET_URL_GENERATOR": custom_password_reset_url_generator,  # Use the function directly, not as a string
    "OLD_PASSWORD_FIELD_ENABLED": True,
    "LOGOUT_ON_PASSWORD_CHANGE": False,
}

# Make sure we have the correct URL patterns for headless mode
HEADLESS_FRONTEND_URLS = {
    "account_confirm_email": "https://app.project.org/account/verify-email/{key}",
    "account_reset_password": "https://app.project.org/account/password/reset",
    "account_reset_password_from_key": "https://app.project.org/account/password/reset/key/{key}",
    "account_signup": "https://app.project.org/account/signup",
    "socialaccount_login_error": "https://app.project.org/account/provider/callback",
}
