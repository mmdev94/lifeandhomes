import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from brokerages.models import Office, Broker
from users.models import Permission
from users.models.role import Role

User = get_user_model()


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def broker_user():

    role = Role.objects.create(name='Broker')

    permission = Permission.objects.create(
        name='Broker Permissions',
        description='Permissions for broker users',
        permissions=Broker.PERMISSIONS
    )

    """Create a user with broker permissions"""
    user = User.objects.create_user(
        username="broker_user",
        email="broker@example.com",
        password="testpassword",
        role=role,
        permission=permission
    )

    office = Office.objects.create(
        office_mls_id="VIEW123456",
        office_name="Real Estate Office",
        office_status="Active",
        office_phone="555-987-6543",
        office_email="office@example.com",
        office_address1="789 View St",
        office_city="View City",
        office_state_or_province="VC",
        office_postal_code="67890",
        office_country="US",
        office_type="Main Office"
    )

    # Create broker profile
    Broker.objects.create(
        user=user,
        member_mls_id="BROKER001",
        member_status="Active",
        member_first_name="Broker",
        member_last_name="User",
        member_email="broker@example.com",
        office=office
    )

    return user


@pytest.fixture
def non_broker_user():
    """Create a user without permission to view brokers"""

    role = Role.objects.create(name='Agent')

    user = User.objects.create_user(
        username="non_broker_user",
        email="non_broker@example.com",
        password="testpassword",
        role=role
    )

    return user


@pytest.fixture
def broker_data():
    """Basic valid broker data for testing"""
    # First create an office for the broker
    office = Office.objects.create(
        office_mls_id="TEST_OFFICE_123",
        office_name="Test Office For New Broker",
        office_status="Active",
        office_phone="555-123-0000",
        office_email="testoffice@example.com",
        office_address1="123 Test Ave",
        office_city="Test City",
        office_state_or_province="TC",
        office_postal_code="12345",
        office_country="US",
        office_type="Main Office"
    )

    return {
        "member_mls_id": "TEST_BROKER123",
        "member_status": "Active",
        "member_first_name": "Test",
        "member_middle_name": "Middle",
        "member_last_name": "Broker",
        "member_email": "testbroker@example.com",
        "member_phone": "555-123-4567",
        "member_license_number": "BR12345",
        "office": str(office.uuid)
    }


class TestBrokerViewSet:
    """Test suite for BrokerViewSet"""

    @pytest.mark.django_db
    def test_list_brokers_with_permission(self, api_client, broker_user):
        """Test that users with broker permissions can list brokers"""
        user = broker_user
        api_client.force_authenticate(user=user)

        url = reverse('brokers-list')
        response = api_client.get(url)

        assert response.status_code == status.HTTP_200_OK
        assert len(response.data) >= 1
        assert any(broker["member_mls_id"] == "BROKER001" for broker in response.data)

    @pytest.mark.django_db
    def test_list_brokers_without_permission(self, api_client, non_broker_user):
        """Test that users without broker permissions cannot list brokers"""
        user = non_broker_user
        api_client.force_authenticate(user=user)

        url = reverse('brokers-list')
        response = api_client.get(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

    @pytest.mark.django_db
    def test_retrieve_broker_with_permission(self, api_client, broker_user):
        """Test that users with broker permissions can retrieve a specific broker"""
        user = broker_user
        api_client.force_authenticate(user=user)
        broker = user.broker_profile

        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.get(url)

        assert response.status_code == status.HTTP_200_OK
        assert response.data["member_mls_id"] == "BROKER001"
        assert response.data["member_first_name"] == "Broker"

    @pytest.mark.django_db
    def test_retrieve_broker_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that users without broker permissions cannot retrieve a specific broker"""
        user = non_broker_user
        api_client.force_authenticate(user=user)
        broker = broker_user.broker_profile

        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.get(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

    @pytest.mark.django_db
    def test_filter_brokers_by_status(self, api_client, broker_user):
        """Test filtering brokers by status query parameter"""
        user = broker_user
        api_client.force_authenticate(user=user)

        url = reverse('brokers-list') + '?status=Active'
        response = api_client.get(url)

        assert response.status_code == status.HTTP_200_OK
        assert all(broker["member_status"] == "Active" for broker in response.data)

    @pytest.mark.django_db
    def test_partial_update_broker_with_permission(self, api_client, broker_user):
        """Test that the owner of a broker profile can update it"""
        user = broker_user
        broker = user.broker_profile

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        updated_data = {"member_first_name": "UpdatedName"}
        response = api_client.patch(url, updated_data, format='json')

        assert response.status_code == status.HTTP_200_OK
        assert response.data["member_first_name"] == "UpdatedName"

        # Refresh from database and verify the update
        broker.refresh_from_db()
        assert broker.member_first_name == "UpdatedName"

    @pytest.mark.django_db
    def test_partial_update_broker_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot update a broker"""
        user = non_broker_user
        broker = broker_user.broker_profile

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        updated_data = {"member_first_name": "UnauthorizedUpdate"}
        response = api_client.patch(url, updated_data, format='json')

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Refresh from database and verify no change
        broker.refresh_from_db()
        assert broker.member_first_name == "Broker"

    @pytest.mark.django_db
    def test_full_update_broker_with_permission(self, api_client, broker_user):
        """Test that the owner of a broker profile can perform a full update (PUT)"""
        user = broker_user
        broker = user.broker_profile
        office = broker.office

        # Prepare complete data for full update
        full_data = {
            "member_mls_id": broker.member_mls_id,  # Keep same MLS ID since it's unique
            "member_status": "Active",
            "member_first_name": "CompletelyUpdated",
            "member_middle_name": "New",
            "member_last_name": "BrokerName",
            "member_email": "updated@example.com",
            "member_phone": "555-999-8888",
            "member_license_number": "BRK98765",
            "office": str(office.uuid)  # Keep same office
        }

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.put(url, full_data, format='json')

        assert response.status_code == status.HTTP_200_OK
        assert response.data["member_first_name"] == "CompletelyUpdated"
        assert response.data["member_last_name"] == "BrokerName"

        # Refresh from database and verify the update
        broker.refresh_from_db()
        assert broker.member_first_name == "CompletelyUpdated"
        assert broker.member_last_name == "BrokerName"
        assert broker.member_email == "updated@example.com"
        assert broker.member_license_number == "BRK98765"

    @pytest.mark.django_db
    def test_full_update_broker_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot perform a full update (PUT)"""
        user = non_broker_user
        broker = broker_user.broker_profile
        office = broker.office

        # Prepare complete data for full update attempt
        full_data = {
            "member_mls_id": broker.member_mls_id,
            "member_status": "Active",
            "member_first_name": "Unauthorized",
            "member_middle_name": "Full",
            "member_last_name": "Update",
            "member_email": "unauthorized@example.com",
            "member_phone": "555-111-2222",
            "member_license_number": "UNAUTH123",
            "office": str(office.uuid)
        }

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.put(url, full_data, format='json')

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Refresh from database and verify no change
        broker.refresh_from_db()
        assert broker.member_first_name != "Unauthorized"
        assert broker.member_email != "unauthorized@example.com"

    @pytest.mark.django_db
    def test_delete_broker_as_owner(self, api_client, broker_user):
        """Test that the owner of a broker profile can delete it"""
        user = broker_user
        broker = user.broker_profile

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.delete(url)

        assert response.status_code == status.HTTP_204_NO_CONTENT

        # Verify the broker was deleted
        assert not Broker.objects.filter(uuid=broker.uuid).exists()

        # Verify the broker is soft deleted and still exists via all_objects manager
        assert Broker.all_objects.filter(uuid=broker.uuid).exists()

    @pytest.mark.django_db
    def test_delete_broker_not_owner(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot delete a broker"""
        user = non_broker_user
        broker = broker_user.broker_profile

        api_client.force_authenticate(user=user)
        url = reverse('brokers-detail', args=[str(broker.uuid)])
        response = api_client.delete(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Verify the broker was not deleted
        assert Broker.objects.filter(uuid=broker.uuid).exists()
