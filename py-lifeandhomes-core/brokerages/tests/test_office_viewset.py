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
    """Create a user with broker permissions"""

    role = Role.objects.create(name='Broker')

    permission = Permission.objects.create(
        name='Broker Permissions',
        description='Permissions for broker users',
        permissions=Broker.PERMISSIONS
    )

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
        office_email="",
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
        office=office
    )

    return user


@pytest.fixture
def non_broker_user():
    """Create a user without permission to view offices"""

    role = Role.objects.create(name='Agent')

    user = User.objects.create_user(
        username="non_broker_user",
        email="non_broker@example.com",
        password="testpassword",
        role=role
    )

    return user


@pytest.fixture
def office_data():
    """Basic valid office data for testing"""
    return {
        "office_mls_id": "TEST123456",
        "office_name": "Test Real Estate Office",
        "office_status": "Active",
        "office_phone": "555-123-4567",
        "office_email": "test@realestate.com",
        "office_address1": "123 Main St",
        "office_city": "Test City",
        "office_state_or_province": "TS",
        "office_postal_code": "12345",
        "office_country": "US",
        "office_type": "Main Office"
    }


class TestOfficeViewSet:
    """Test suite for OfficeViewSet"""

    @pytest.mark.django_db
    def test_list_offices_with_permission(self, api_client, broker_user):
        """Test that users with CAN_VIEW_OFFICES permission can list offices"""
        # Broker users have CAN_VIEW_OFFICES permission by default
        user = broker_user
        api_client.force_authenticate(user=user)

        url = reverse('offices-list')
        response = api_client.get(url)

        assert response.status_code == status.HTTP_200_OK
        assert len(response.data) >= 1
        assert any(office["office_mls_id"] == "VIEW123456" for office in response.data)

    @pytest.mark.django_db
    def test_list_offices_without_permission(self, api_client, non_broker_user):
        """Test that users without CAN_VIEW_OFFICES permission cannot list offices"""
        # AgentSubscriber users don't have CAN_VIEW_OFFICES permission by default
        user = non_broker_user
        api_client.force_authenticate(user=user)

        url = reverse('offices-list')
        response = api_client.get(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

    @pytest.mark.django_db
    def test_retrieve_office_with_permission(self, api_client, broker_user):
        """Test that users with CAN_VIEW_OFFICES permission can retrieve a specific office"""
        # Broker users have CAN_VIEW_OFFICES permission by default
        user = broker_user
        api_client.force_authenticate(user=user)
        office = user.broker_profile.office

        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.get(url)

        assert response.status_code == status.HTTP_200_OK
        assert response.data["office_mls_id"] == "VIEW123456"
        assert response.data["office_name"] == "Real Estate Office"
        assert response.data["formatted_address"] == "789 View St, View City, VC 67890"

    @pytest.mark.django_db
    def test_retrieve_office_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that users without CAN_VIEW_OFFICES permission cannot retrieve a specific office"""
        # AgentSubscriber users don't have CAN_VIEW_OFFICES permission by default
        user = non_broker_user
        api_client.force_authenticate(user=user)
        office = broker_user.broker_profile.office

        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.get(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

    @pytest.mark.django_db
    def test_create_office_with_permission(self, api_client, broker_user, office_data):
        """Test that users with CAN_CREATE_OFFICES permission can create an office"""
        # Broker users have CAN_CREATE_OFFICES permission by default
        user = broker_user
        api_client.force_authenticate(user=user)

        url = reverse('offices-list')
        response = api_client.post(url, office_data, format='json')

        assert response.status_code == status.HTTP_201_CREATED
        assert response.data["office_mls_id"] == office_data["office_mls_id"]
        assert response.data["office_name"] == office_data["office_name"]

        # Verify the office was created in the database
        assert Office.objects.filter(office_mls_id=office_data["office_mls_id"]).exists()

    @pytest.mark.django_db
    def test_create_office_without_permission(self, api_client, non_broker_user, office_data):
        """Test that users without CAN_CREATE_OFFICES permission cannot create an office"""
        # AgentSubscriber users don't have CAN_CREATE_OFFICES permission by default
        user = non_broker_user
        api_client.force_authenticate(user=user)

        url = reverse('offices-list')
        response = api_client.post(url, office_data, format='json')

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Verify the office was not created in the database
        assert not Office.objects.filter(office_mls_id=office_data["office_mls_id"]).exists()

    @pytest.mark.django_db
    def test_partial_update_office_with_permission(self, api_client, broker_user):
        """Test that the owner of an office can update it"""
        user = broker_user
        broker = user.broker_profile
        office = broker.office

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        updated_data = {"office_name": "Updated Office Name"}
        response = api_client.patch(url, updated_data, format='json')

        assert response.status_code == status.HTTP_200_OK
        assert response.data["office_name"] == "Updated Office Name"

        # Refresh from database and verify the update
        office.refresh_from_db()
        assert office.office_name == "Updated Office Name"

    @pytest.mark.django_db
    def test_partial_update_office_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot update an office"""
        user = non_broker_user
        office = broker_user.broker_profile.office

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        updated_data = {"office_name": "Unauthorized Update"}
        response = api_client.patch(url, updated_data, format='json')

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Refresh from database and verify no change
        office.refresh_from_db()
        assert office.office_name == "Real Estate Office"

    @pytest.mark.django_db
    def test_full_update_office_with_permission(self, api_client, broker_user):
        """Test that the owner of an office can perform a full update (PUT)"""
        user = broker_user
        broker = user.broker_profile
        office = broker.office

        # Prepare complete data for full update
        full_data = {
            "office_mls_id": office.office_mls_id,
            "office_name": "Completely Updated Office Name",
            "office_status": "Active",
            "office_phone": "555-999-8888",
            "office_email": "updated@realestate.com",
            "office_address1": "789 New Address Ave",
            "office_city": "New City",
            "office_state_or_province": "NS",
            "office_postal_code": "98765",
            "office_country": "US",
            "office_type": "Branch Office"
        }

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.put(url, full_data, format='json')

        assert response.status_code == status.HTTP_200_OK
        assert response.data["office_name"] == "Completely Updated Office Name"
        assert response.data["office_phone"] == "555-999-8888"
        assert response.data["office_city"] == "New City"

        # Refresh from database and verify the update
        office.refresh_from_db()
        assert office.office_name == "Completely Updated Office Name"
        assert office.office_phone == "555-999-8888"
        assert office.office_city == "New City"
        assert office.office_state_or_province == "NS"
        assert office.office_type == "Branch Office"

    @pytest.mark.django_db
    def test_full_update_office_without_permission(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot perform a full update (PUT)"""
        user = non_broker_user
        office = broker_user.broker_profile.office

        # Note: The office is not assigned to this user's broker

        # Prepare complete data for full update attempt
        full_data = {
            "office_mls_id": office.office_mls_id,
            "office_name": "Unauthorized Full Update",
            "office_status": "Active",
            "office_phone": "555-111-2222",
            "office_email": "unauthorized@realestate.com",
            "office_address1": "456 Hack St",
            "office_city": "Unauthorized City",
            "office_state_or_province": "UC",
            "office_postal_code": "11111",
            "office_country": "US",
            "office_type": "Main Office"
        }

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.put(url, full_data, format='json')

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Refresh from database and verify no change
        office.refresh_from_db()
        assert office.office_name != "Unauthorized Full Update"
        assert office.office_city != "Unauthorized City"

    @pytest.mark.django_db
    def test_delete_office_as_owner(self, api_client, broker_user):
        """Test that the owner of an office can delete it"""
        user = broker_user
        broker = user.broker_profile
        office = broker.office

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.delete(url)

        assert response.status_code == status.HTTP_204_NO_CONTENT

        # Verify the office was deleted
        assert not Office.objects.filter(uuid=office.uuid).exists()

    @pytest.mark.django_db
    def test_delete_office_not_owner(self, api_client, broker_user, non_broker_user):
        """Test that non-owners cannot delete an office"""
        user = non_broker_user
        broker = broker_user.broker_profile
        office = broker.office

        api_client.force_authenticate(user=user)
        url = reverse('offices-detail', args=[str(office.uuid)])
        response = api_client.delete(url)

        assert response.status_code == status.HTTP_403_FORBIDDEN

        # Verify the office was not deleted
        assert Office.objects.filter(uuid=office.uuid).exists()
