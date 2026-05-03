from datetime import timedelta
from unittest import mock

import pytest
from django.contrib.auth import authenticate
from django.core.exceptions import ValidationError
from django.test import override_settings

from users.models import CustomUser


@pytest.fixture
def user():
    return CustomUser.objects.create_user(
        username='testuser',
        email='test@example.com',
        password='correctpassword123'
    )


@pytest.mark.django_db
class TestAuthenticationLockout:
    def test_successful_login(self, user):
        """Test successful login resets failed attempts"""
        user.failed_login_attempts = 2
        user.save()

        authenticated_user: CustomUser | None = authenticate(None, email='test@example.com', password='correctpassword123')
        assert authenticated_user is not None
        assert authenticated_user.failed_login_attempts == 0
        assert authenticated_user.locked_until is None

    def test_failed_login_increments_counter(self, user):
        """Test that failed login attempts increment the counter"""
        authenticate(None, email='test@example.com', password='wrongpassword')

        user.refresh_from_db()
        assert user.failed_login_attempts == 1
        assert user.locked_until is None

    @override_settings(MAX_FAILED_LOGIN_ATTEMPTS=3)
    def test_account_locks_after_max_attempts(self, user):
        """Test that account gets locked after exceeding maximum attempts"""
        from django.conf import settings

        # Attempt login with wrong password multiple times
        for _ in range(settings.MAX_FAILED_LOGIN_ATTEMPTS):
            authenticate(None, email='test@example.com', password='wrongpassword')

        # User should now be locked
        with pytest.raises(ValidationError) as exc_info:
            authenticate(None, email='test@example.com', password='wrongpassword')

        assert "Account is now locked" in str(exc_info.value)
        user.refresh_from_db()

        # Verify correct password won't work when locked
        with pytest.raises(ValidationError) as exc_info:
            authenticate(None, email='test@example.com', password='correctpassword123')

        assert user.is_locked
        assert user.locked_until is not None
        assert "Account is locked" in str(exc_info.value)

    @override_settings(MAX_FAILED_LOGIN_ATTEMPTS=3, ACCOUNT_LOCKOUT_DURATION=300)  # 5 minutes lockout
    def test_lockout_duration(self, user):
        """Test that account remains locked for the duration and unlocks after the lockout period"""
        from django.conf import settings
        max_attempts = settings.MAX_FAILED_LOGIN_ATTEMPTS

        # Lock the account
        for _ in range(max_attempts):
            authenticate(None, email='test@example.com', password='wrongpassword')

        with pytest.raises(ValidationError) as exc_info:
            authenticate(None, email='test@example.com', password='wrongpassword')

        assert "Account is now locked" in str(exc_info.value)
        user.refresh_from_db()
        original_lockout_time = user.locked_until

        # Mock the current time to be just before unlock time
        just_before_unlock = original_lockout_time - timedelta(seconds=1)
        with mock.patch('django.utils.timezone.now', return_value=just_before_unlock):
            # Verify still locked
            user.refresh_from_db()
            assert user.is_locked
            with pytest.raises(ValidationError):
                authenticate(None, email='test@example.com', password='correctpassword123')

        # Mock the current time to be just after unlock time
        just_after_unlock = original_lockout_time + timedelta(seconds=1)
        with mock.patch('django.utils.timezone.now', return_value=just_after_unlock):
            # Verify unlocked
            authenticated_user: CustomUser | None = authenticate(None, email='test@example.com', password='correctpassword123')
            assert authenticated_user is not None
            assert authenticated_user.failed_login_attempts == 0

    def test_nonexistent_user_login(self):
        """Test login attempt with non-existent user"""
        user = authenticate(None, email='nonexistent@example.com', password='anypassword')
        assert user is None

    def test_none_credentials(self):
        """Test that None email or password returns None"""
        assert authenticate(None, email=None, password='password') is None
        assert authenticate(None, email='test@example.com', password=None) is None
        assert authenticate(None, email=None, password=None) is None
