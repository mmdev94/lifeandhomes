from rest_framework import serializers
from .models import Office, Broker


class OfficeSerializer(serializers.ModelSerializer):
    """Serializer for the Office model"""
    formatted_address = serializers.ReadOnlyField()
    is_franchise = serializers.ReadOnlyField()

    class Meta:
        model = Office
        fields = [
            'uuid', 'office_mls_id', 'office_name', 'office_status',
            'office_phone', 'office_phone_ext', 'office_fax', 'office_email',
            'office_address1', 'office_address2', 'office_city',
            'office_state_or_province', 'office_postal_code',
            'office_postal_code_plus4', 'office_county_or_parish',
            'office_country', 'office_type', 'franchise_name',
            'office_website', 'social_media_facebook', 'social_media_twitter',
            'social_media_instagram', 'social_media_linkedin',
            'license_number', 'license_state', 'formatted_address', 'is_franchise',
            'created_at', 'updated_at'
        ]


class BrokerSerializer(serializers.ModelSerializer):
    """Serializer for the Broker model"""

    class Meta:
        model = Broker
        fields = [
            'uuid', 'member_mls_id', 'member_status', 'member_first_name',
            'member_last_name', 'member_email', 'member_license_number',
            'created_at', 'updated_at'
        ]
