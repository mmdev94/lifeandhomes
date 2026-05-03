from rest_framework import serializers

from listings.models import Showing


class ShowingSerializer(serializers.ModelSerializer):
    agent = serializers.ReadOnlyField(source='agent.uuid')
    showing_property = serializers.ReadOnlyField(source='showing_property.uuid')

    class Meta:
        model = Showing
        fields = [
            'uuid',
            'created_at',
            'updated_at',
            'date',
            'duration',
            'status',
            'type',
            'agent',
            'client_name',
            'client_phone',
            'client_email',
            'is_prequalified',
            'feedback_requested',
            'feedback_received',
            'feedback_date',
            'property_condition_rating',
            'location_rating',
            'price_rating',
            'overall_interest_rating',
            'likes',
            'dislikes',
            'general_comments',
            'interested_in_offers',
            'followup_date',
            'access_instructions',
            'lockbox_code',
            'notify_listing_agent',
            'notify_seller',
            'showing_property',
            'listing',
        ]
        read_only_fields = ['uuid', 'created_at', 'updated_at']
