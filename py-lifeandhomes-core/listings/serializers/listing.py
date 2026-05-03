from rest_framework import serializers

from listings.models import Listing
from listings.serializers import ListingImageSerializer


class ListingSerializer(serializers.ModelSerializer):
    images = ListingImageSerializer(many=True, read_only=True)

    class Meta:
        model = Listing
        fields = [
            'uuid',
            'created_at',
            'updated_at',
            'listing_id',
            'list_price',
            'list_price_low',
            'original_list_price',
            'mls_status',
            'status_change_timestamp',
            'days_on_market',
            'list_agent',
            'co_list_agent',
            'list_office',
            'co_list_office',
            'public_remarks',
            'private_remarks',
            'list_date',
            'expiration_date',
            'contract_date',
            'close_date',
            'cancellation_date',
            'on_market_date',
            'off_market_date',
            'virtual_tour_uri',
            'property_website_uri',
            'compensation_type',
            'compensation_amount',
            'showing_instructions',
            'showing_contact_name',
            'showing_contact_phone',
            'syndicate_to_public',
            'syndicate_to_broker',
            'allow_automated_valuation',
            'allow_third_party_comments',
            'listing_agreement_type',
            'listing_property',
            'images'
        ]
        read_only_fields = ['uuid', 'created_at', 'updated_at']
