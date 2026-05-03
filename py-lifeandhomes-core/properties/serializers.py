from rest_framework import serializers

from .models import Property, ResidentialDetails, LandDetails, CommercialDetails, MultiFamilyDetails


class ResidentialDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResidentialDetails
        fields = (
            "uuid",
            "garage_spaces",
            "fireplaces_total",
            "cooling",
            "heating",
            "water_source",
            "sewer",
            "flooring",
            "roof",
            "view",
            "basement_yn",
            "basement_finished",
            "foundation_type",
            "electric_service",
            "floor_number",
            "pool",
            "spa_hot_tub",
            "fireplace",
            "solar_panels",
            "security_system",
            "smart_home",
            "wine_cellar",
            "home_theater",
            "guest_house",
            "workshop",
            "rv_parking",
            "waterfront",
            "created_at",
            "updated_at",
        )


class LandDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandDetails
        fields = (
            "uuid",
            "land_use",
            "topography",
            "soil_type",
            "fencing",
            "road_surface_type",
            "road_frontage_type",
            "utilities_available",
            "water_rights",
            "mineral_rights",
            "lot_size_acres",
            "zoning",
            "road_frontage",
            "created_at",
            "updated_at",
        )


class CommercialDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = CommercialDetails
        fields = (
            "uuid",
            "business_type",
            "building_size_sqft",
            "office_area",
            "warehouse_area",
            "parking_spaces_total",
            "number_of_floors",
            "parking_ratio",
            "occupancy_rate",
            "number_of_tenants",
            "average_rent_per_sqft",
            "class_of_space",
            "loading_dock",
            "created_at",
            "updated_at",
        )


class MultiFamilyDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = MultiFamilyDetails
        fields = (
            "uuid",
            "total_units",
            "studio_units",
            "one_bedroom_units",
            "two_bedroom_units",
            "three_bedroom_units",
            "total_building_area",
            "number_buildings",
            "laundry_type",
            "annual_gross_income",
            "annual_operating_expenses",
            "cap_rate",
            "created_at",
            "updated_at",
        )


class PropertySerializer(serializers.ModelSerializer):
    """
    Serializer for the Property model with RESO compliance.
    """
    residential_details = ResidentialDetailsSerializer(read_only=True)
    land_details = LandDetailsSerializer(read_only=True)
    commercial_details = CommercialDetailsSerializer(read_only=True)
    multi_family_details = MultiFamilyDetailsSerializer(read_only=True)
    formatted_address = serializers.ReadOnlyField()

    class Meta:
        model = Property
        fields = (
            "uuid",
            "property_type",
            "property_sub_type",
            "unparsed_address",
            "street_number",
            "street_dir_prefix",
            "street_name",
            "street_suffix",
            "street_dir_suffix",
            "unit_number",
            "city",
            "state_or_province",
            "postal_code",
            "county_or_parish",
            "country",
            "latitude",
            "longitude",
            "bedrooms_total",
            "bathrooms_total",
            "living_area",
            "living_area_units",
            "lot_size_area",
            "lot_size_units",
            "year_built",
            "is_fsbo",
            "fsbo_owner_name",
            "fsbo_owner_phone",
            "fsbo_owner_email",
            # Additional Property Fields
            "bathrooms_full",
            "bathrooms_half",
            "stories",
            "hoa_fee",
            "hoa_fee_frequency",
            "parking_spaces",
            "parking_type",
            "zoning_designation",
            # Amenity Fields
            "pool_features",
            "fitness_center",
            "elevator_yn",
            "business_center",
            "concierge",
            "doorman",
            "rooftop_deck",
            "party_room",
            "guest_parking",
            "pet_friendly",
            "bike_storage",
            "package_room",
            "balcony_patio",
            "storage_unit",
            "clubhouse",
            "playground",
            "gated_community",
            "security_features",
            "covered_parking",
            "storage_space",
            "on_site_management",
            "package_receiving",
            "ev_charging",
            # Nested Details
            "formatted_address",
            "residential_details",
            "land_details",
            "commercial_details",
            "multi_family_details",
            "created_at",
            "updated_at",
        )


class PropertyCreateUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer for creating and updating properties.
    Excludes read-only fields and nested relationships.
    """
    
    class Meta:
        model = Property
        fields = (
            "property_type",
            "property_sub_type",
            "unparsed_address",
            "street_number",
            "street_dir_prefix",
            "street_name",
            "street_suffix",
            "street_dir_suffix",
            "unit_number",
            "city",
            "state_or_province",
            "postal_code",
            "county_or_parish",
            "country",
            "latitude",
            "longitude",
            "bedrooms_total",
            "bathrooms_total",
            "living_area",
            "living_area_units",
            "lot_size_area",
            "lot_size_units",
            "year_built",
            "is_fsbo",
            "fsbo_owner_name",
            "fsbo_owner_phone",
            "fsbo_owner_email",
            # Additional Property Fields
            "bathrooms_full",
            "bathrooms_half",
            "stories",
            "hoa_fee",
            "hoa_fee_frequency",
            "parking_spaces",
            "parking_type",
            "zoning_designation",
            # Amenity Fields
            "pool_features",
            "fitness_center",
            "elevator_yn",
            "business_center",
            "concierge",
            "doorman",
            "rooftop_deck",
            "party_room",
            "guest_parking",
            "pet_friendly",
            "bike_storage",
            "package_room",
            "balcony_patio",
            "storage_unit",
            "clubhouse",
            "playground",
            "gated_community",
            "security_features",
            "covered_parking",
            "storage_space",
            "on_site_management",
            "package_receiving",
            "ev_charging",
        )
