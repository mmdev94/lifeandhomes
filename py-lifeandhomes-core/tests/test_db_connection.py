import pytest
from django.db import connection

@pytest.mark.django_db
def test_database_connection():
    """Test that we can connect to the PostgreSQL database."""
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1")
        result = cursor.fetchone()[0]
        assert result == 1
