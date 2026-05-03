import pytest
from testcontainers.postgres import PostgresContainer
from testcontainers.redis import RedisContainer
from django.conf import settings

from lifeandhomes.test_settings import DATABASES


@pytest.fixture(scope="session")
def postgres_container():
    """Start a PostgreSQL container for testing."""
    postgres = PostgresContainer(
        "postgres:14.5",
        dbname=DATABASES["default"]["NAME"],
        username=DATABASES["default"]["USER"],
        password=DATABASES["default"]["PASSWORD"],
    )
    postgres.start()
    yield postgres
    postgres.stop()


@pytest.fixture(scope="session")
def redis_container():
    """Start a Redis container for testing."""
    redis = RedisContainer("redis:7-alpine")
    redis.start()
    yield redis
    redis.stop()


@pytest.fixture(scope="session")
def django_db_setup(postgres_container, redis_container):
    """Configure Django to use the PostgreSQL and Redis containers and run migrations."""

    # Override the default database settings with the testcontainers PostgreSQL settings
    settings.DATABASES["default"] = {
        "HOST": postgres_container.get_container_host_ip(),
        "PORT": postgres_container.get_exposed_port(5432),
    }

    # Override Redis settings with the testcontainers Redis settings
    redis_url = f"redis://{redis_container.get_container_host_ip()}:{redis_container.get_exposed_port(6379)}/1"
    settings.CACHES["default"]["LOCATION"] = redis_url

    # Return without running migrations here
    # The migrations will be handled by pytest-django's internal fixtures
    return


@pytest.fixture(scope="session")
def django_db_setup_with_migrations(django_db_setup, django_db_blocker):
    """Run migrations after database setup.

    We run migrations in a separate fixture with django_db_blocker.unblock() because:
    1. pytest-django controls database access to ensure test isolation
    2. Direct database access during setup would violate pytest-django's permission system
    3. This approach respects pytest-django's transaction management while still allowing
       us to use our custom testcontainers database
    """
    with django_db_blocker.unblock():
        # Run migrations using call_command which is more reliable
        from django.core.management import call_command

        call_command("migrate")


@pytest.fixture
def test_user(django_db_setup_with_migrations):
    """Create a test user that can be used across tests"""
    from django.contrib.auth import get_user_model

    User = get_user_model()

    # Use get_or_create to avoid duplicate user errors in tests
    user, created = User.objects.get_or_create(
        email="testuser@example.com",
        username="testuser",  # Include username as CustomUser extends AbstractUser
        defaults={"is_active": True},
    )

    if created:
        user.set_password("testpassword123")
        user.save()

    return user


@pytest.fixture
def authenticated_client(test_user):
    """Create an authenticated client with the test user"""
    from rest_framework.test import APIClient

    client = APIClient()
    client.force_authenticate(user=test_user)
    return client
