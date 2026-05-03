from django.db import models

from utils.models import CommonFieldsModel


# RESO-Compliant Enums (based on RESO Data Dictionary)
class PropertyTypeChoices(models.TextChoices):
    RESIDENTIAL = "Residential", "Residential"
    MULTI_FAMILY = "MultiFamily", "Multi-Family" 
    COMMERCIAL_SALE = "CommercialSale", "Commercial Sale"
    COMMERCIAL_LEASE = "CommercialLease", "Commercial Lease"
    LAND = "Land", "Land"
    RENTAL = "Rental", "Rental"
    MANUFACTURED_HOME = "ManufacturedHome", "Manufactured Home"
    FARM_RANCH = "FarmRanch", "Farm Ranch"


class PropertySubTypeChoices(models.TextChoices):
    # Residential
    SINGLE_FAMILY_RESIDENCE = "SingleFamilyResidence", "Single Family Residence"
    CONDOMINIUM = "Condominium", "Condominium"
    TOWNHOUSE = "Townhouse", "Townhouse"
    DUPLEX = "Duplex", "Duplex"
    TRIPLEX = "Triplex", "Triplex"
    FOURPLEX = "Fourplex", "Fourplex"
    MANUFACTURED_HOME = "ManufacturedHome", "Manufactured Home"
    MOBILE_HOME = "MobileHome", "Mobile Home"
    COOPERATIVE_UNIT = "CooperativeUnit", "Cooperative Unit"
    # Commercial
    OFFICE = "Office", "Office"
    RETAIL = "Retail", "Retail"
    WAREHOUSE = "Warehouse", "Warehouse"
    INDUSTRIAL = "Industrial", "Industrial"
    MIXED_USE = "MixedUse", "Mixed Use"
    SPECIAL_PURPOSE = "SpecialPurpose", "Special Purpose"
    # Land
    AGRICULTURAL = "Agricultural", "Agricultural"
    RESIDENTIAL_LAND = "ResidentialLand", "Residential Land"
    COMMERCIAL_LAND = "CommercialLand", "Commercial Land"
    RECREATIONAL = "Recreational", "Recreational"
    UNDEVELOPED = "Undeveloped", "Undeveloped"


class HOAFeeFrequencyChoices(models.TextChoices):
    MONTHLY = "Monthly", "Monthly"
    QUARTERLY = "Quarterly", "Quarterly"
    ANNUALLY = "Annually", "Annually"


class ParkingType(models.TextChoices):
    ASSIGNED = 'assigned', 'Assigned'
    GARAGE = 'garage', 'Garage'
    COVERED = 'covered', 'Covered'
    OPEN = 'open', 'Open'
    NONE = 'none', 'None'


class FoundationTypeChoices(models.TextChoices):
    SLAB = 'slab', 'Slab'
    CRAWL_SPACE = 'crawl_space', 'Crawl Space'
    BASEMENT = 'basement', 'Basement'
    PIER_BEAM = 'pier_beam', 'Pier Beam'


class LaundryTypeChoices(models.TextChoices):
    IN_UNIT = 'in_unit', 'In Unit'
    COMMON_AREA = 'common_area', 'Common Area'
    HOOKUPS_ONLY = 'hookups_only', 'Hookups Only'
    NONE = 'none', 'None'


class OfficeClassChoices(models.TextChoices):
    CLASS_A = 'A', 'Class A'
    CLASS_B = 'B', 'Class B'
    CLASS_C = 'C', 'Class C'


class UtilitiesAvailableChoices(models.TextChoices):
    ALL = 'all', 'All'
    ELECTRIC_ONLY = 'electric_only', 'Electric Only'
    ELECTRIC_WATER = 'electric_water', 'Electric & Water'
    NONE = 'none', 'None'


class Property(CommonFieldsModel):
    """
    RESO Property Resource - Core property/listing information
    Follows RESO Data Dictionary standards with your established patterns
    """
    
    # Basic Property Information - RESO Names
    property_type = models.CharField(
        max_length=50,
        choices=PropertyTypeChoices.choices,
        help_text="RESO PropertyType"
    )
    property_sub_type = models.CharField(
        max_length=50,
        choices=PropertySubTypeChoices.choices,
        blank=True,
        help_text="RESO PropertySubType"
    )
    
    # Address Information - RESO Standard Structure
    unparsed_address = models.CharField(
        max_length=500, 
        blank=True,
        help_text="RESO UnparsedAddress"
    )
    street_number = models.CharField(max_length=25, blank=True)
    street_dir_prefix = models.CharField(max_length=25, blank=True)
    street_name = models.CharField(max_length=100, blank=True)
    street_suffix = models.CharField(max_length=25, blank=True)
    street_dir_suffix = models.CharField(max_length=25, blank=True)
    unit_number = models.CharField(max_length=25, blank=True)
    city = models.CharField(max_length=100)
    state_or_province = models.CharField(
        max_length=50,
        help_text="RESO StateOrProvince"
    )
    postal_code = models.CharField(max_length=20)
    county_or_parish = models.CharField(max_length=100, blank=True)
    country = models.CharField(max_length=2, default='US')
    
    # Geographic - RESO Fields
    latitude = models.FloatField(blank=True, null=True)
    longitude = models.FloatField(blank=True, null=True)
    
    # Property Details - RESO Names
    bedrooms_total = models.IntegerField(
        blank=True, 
        null=True,
        help_text="RESO BedroomsTotal"
    )
    bathrooms_total = models.DecimalField(
        max_digits=4, 
        decimal_places=1, 
        blank=True, 
        null=True,
        help_text="RESO BathroomsTotal"
    )
    living_area = models.IntegerField(
        blank=True, 
        null=True,
        help_text="RESO LivingArea in square feet"
    )
    living_area_units = models.CharField(
        max_length=50, 
        default='SqFt',
        help_text="RESO LivingAreaUnits"
    )
    lot_size_area = models.DecimalField(
        max_digits=15, 
        decimal_places=4, 
        blank=True, 
        null=True,
        help_text="RESO LotSizeArea"
    )
    lot_size_units = models.CharField(
        max_length=50, 
        blank=True,
        help_text="RESO LotSizeUnits"
    )
    year_built = models.IntegerField(
        blank=True, 
        null=True,
        help_text="RESO YearBuilt"
    )
    
    # FSBO Support
    is_fsbo = models.BooleanField(default=False)
    fsbo_owner_name = models.CharField(max_length=200, blank=True)
    fsbo_owner_phone = models.CharField(max_length=20, blank=True)
    fsbo_owner_email = models.EmailField(blank=True)

    bathrooms_full = models.SmallIntegerField(
        null=True,
        blank=True,
        help_text="RESO BathroomsFull"
    )

    bathrooms_half = models.SmallIntegerField(
        null=True,
        blank=True,
        help_text="RESO BathroomsHalf"
    )
    stories = models.SmallIntegerField(
        null=True,
        blank=True,
        help_text="RESO Stories - number of stories in the property"
    )

    hoa_fee = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="RESO HOAFee - Homeowners Association fee"
    )

    hoa_fee_frequency = models.CharField(
        max_length=50,
        null=True,
        blank=True,
        choices=HOAFeeFrequencyChoices.choices,
        help_text="RESO HOAFeeFrequency - frequency of HOA fee"
    )

    parking_spaces = models.SmallIntegerField(
        null=True,
        blank=True,
        help_text="RESO ParkingSpaces - total parking spaces available"
    )

    parking_type = models.CharField(
        max_length=100,
        null=True,
        blank=True,
        choices=ParkingType.choices,
        help_text="RESO ParkingType - type of parking available"
    )

    zoning_designation = models.CharField(
        max_length=100,
        blank=True,
        help_text="RESO ZoningDesignation - zoning classification of the property"
    )

    # Amenity Fields
    pool_features = models.BooleanField(
        default=False,
        help_text="Pool availability/features"
    )
    fitness_center = models.BooleanField(
        default=False,
        help_text="Fitness center availability"
    )
    elevator_yn = models.BooleanField(
        default=False,
        help_text="Elevator availability"
    )
    business_center = models.BooleanField(
        default=False,
        help_text="Business center availability"
    )
    concierge = models.BooleanField(
        default=False,
        help_text="Concierge service"
    )
    doorman = models.BooleanField(
        default=False,
        help_text="Doorman service"
    )
    rooftop_deck = models.BooleanField(
        default=False,
        help_text="Rooftop deck availability"
    )
    party_room = models.BooleanField(
        default=False,
        help_text="Party/community room"
    )
    guest_parking = models.BooleanField(
        default=False,
        help_text="Guest parking availability"
    )
    pet_friendly = models.BooleanField(
        default=False,
        help_text="Pet-friendly property"
    )
    bike_storage = models.BooleanField(
        default=False,
        help_text="Bike storage availability"
    )
    package_room = models.BooleanField(
        default=False,
        help_text="Package receiving room"
    )
    balcony_patio = models.BooleanField(
        default=False,
        help_text="Balcony or patio availability"
    )
    storage_unit = models.BooleanField(
        default=False,
        help_text="Storage unit availability"
    )
    clubhouse = models.BooleanField(
        default=False,
        help_text="Clubhouse availability"
    )
    playground = models.BooleanField(
        default=False,
        help_text="Playground availability"
    )
    gated_community = models.BooleanField(
        default=False,
        help_text="Gated community"
    )
    security_features = models.BooleanField(
        default=False,
        help_text="Security features availability"
    )
    covered_parking = models.BooleanField(
        default=False,
        help_text="Covered parking"
    )
    storage_space = models.BooleanField(
        default=False,
        help_text="Storage space availability"
    )
    on_site_management = models.BooleanField(
        default=False,
        help_text="On-site management"
    )
    package_receiving = models.BooleanField(
        default=False,
        help_text="Package receiving service"
    )
    ev_charging = models.BooleanField(
        default=False,
        help_text="EV charging stations"
    )

    class Meta:
        verbose_name = "Property"
        verbose_name_plural = "Properties"
        indexes = [
            models.Index(fields=['city', 'state_or_province']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.unparsed_address or f'{self.city}, {self.state_or_province}'}"
    
    @property
    def formatted_address(self):
        if self.unparsed_address:
            return self.unparsed_address
        parts = [self.street_number, self.street_dir_prefix, self.street_name, 
                self.street_suffix, self.street_dir_suffix, self.unit_number]
        street = ' '.join([p for p in parts if p])
        return f"{street}, {self.city}, {self.state_or_province} {self.postal_code}".strip()


# Property Type-Specific Details (following your role pattern)
class ResidentialDetails(CommonFieldsModel):
    """Additional details specific to residential properties"""
    property = models.OneToOneField(
        Property, 
        on_delete=models.CASCADE, 
        related_name="residential_details"
    )
    
    # Residential-specific fields
    garage_spaces = models.DecimalField(
        max_digits=3, 
        decimal_places=1, 
        blank=True, 
        null=True
    )
    fireplaces_total = models.IntegerField(blank=True, null=True)
    
    # HVAC
    cooling = models.CharField(max_length=100, blank=True)
    heating = models.CharField(max_length=100, blank=True)
    
    # Utilities
    water_source = models.CharField(max_length=50, blank=True)
    sewer = models.CharField(max_length=50, blank=True)
    
    # Features
    flooring = models.CharField(max_length=100, blank=True)
    roof = models.CharField(max_length=100, blank=True)
    view = models.CharField(max_length=100, blank=True)
    
    # Basement and Foundation
    basement_yn = models.BooleanField(
        default=False,
        help_text="Has basement (Yes/No)"
    )
    basement_finished = models.BooleanField(
        default=False,
        help_text="Is basement finished"
    )
    foundation_type = models.CharField(
        max_length=50,
        blank=True,
        choices=FoundationTypeChoices.choices,
        help_text="Type of foundation"
    )
    electric_service = models.CharField(
        max_length=50,
        blank=True,
        help_text="Electric service amperage"
    )
    floor_number = models.IntegerField(
        blank=True,
        null=True,
        help_text="Floor number for condos/apartments"
    )

    # Additional Amenity Fields
    pool = models.BooleanField(default=False, help_text="Pool availability")
    spa_hot_tub = models.BooleanField(default=False, help_text="Spa/Hot Tub availability")
    fireplace = models.BooleanField(default=False, help_text="Fireplace availability")
    solar_panels = models.BooleanField(default=False, help_text="Solar panels installed")
    security_system = models.BooleanField(default=False, help_text="Security system installed")
    smart_home = models.BooleanField(default=False, help_text="Smart home features")
    wine_cellar = models.BooleanField(default=False, help_text="Wine cellar availability")
    home_theater = models.BooleanField(default=False, help_text="Home theater room")
    guest_house = models.BooleanField(default=False, help_text="Guest house on property")
    workshop = models.BooleanField(default=False, help_text="Workshop/garage workspace")
    rv_parking = models.BooleanField(default=False, help_text="RV parking availability")
    waterfront = models.BooleanField(default=False, help_text="Waterfront property")

    def __str__(self):
        return f"Residential Details for {self.property}"


class LandDetails(CommonFieldsModel):
    """Additional details specific to land properties"""
    property = models.OneToOneField(
        Property,
        on_delete=models.CASCADE,
        related_name="land_details"
    )
    
    land_use = models.CharField(
        max_length=100,
        blank=True,
        help_text="Current land use designation"
    )
    topography = models.CharField(max_length=100, blank=True)
    soil_type = models.CharField(max_length=100, blank=True)
    fencing = models.CharField(max_length=100, blank=True)
    road_surface_type = models.CharField(max_length=100, blank=True)
    road_frontage_type = models.CharField(max_length=100, blank=True)

    # Additional Land Fields
    utilities_available = models.CharField(
        max_length=50,
        blank=True,
        choices=UtilitiesAvailableChoices.choices,
        help_text="Available utilities (all, electric_only, electric_water, none)"
    )
    water_rights = models.BooleanField(
        default=False,
        help_text="Water rights included"
    )
    mineral_rights = models.BooleanField(
        default=False,
        help_text="Mineral rights included"
    )
    lot_size_acres = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Lot size in acres"
    )
    zoning = models.CharField(
        max_length=100,
        blank=True,
        help_text="Zoning designation"
    )
    road_frontage = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Road frontage in feet"
    )

    def __str__(self):
        return f"Land Details for {self.property}"


class CommercialDetails(CommonFieldsModel):
    """Additional details specific to commercial properties"""
    property = models.OneToOneField(
        Property,
        on_delete=models.CASCADE,
        related_name="commercial_details"
    )
    
    business_type = models.CharField(max_length=100, blank=True)
    building_size_sqft = models.IntegerField(blank=True, null=True)
    office_area = models.IntegerField(blank=True, null=True)
    warehouse_area = models.IntegerField(blank=True, null=True)
    parking_spaces_total = models.IntegerField(blank=True, null=True)
    
    # Additional Commercial Fields
    number_of_floors = models.IntegerField(
        blank=True,
        null=True,
        help_text="Number of floors"
    )
    parking_ratio = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Parking spaces per 1000 sq ft"
    )
    occupancy_rate = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Current occupancy rate percentage"
    )
    number_of_tenants = models.IntegerField(
        blank=True,
        null=True,
        help_text="Number of current tenants"
    )
    average_rent_per_sqft = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Average rent per square foot"
    )
    class_of_space = models.CharField(
        max_length=1,
        blank=True,
        choices=OfficeClassChoices.choices,
        help_text="Class of office space (A, B, C)"
    )
    loading_dock = models.BooleanField(
        default=False,
        help_text="Loading dock availability"
    )

    def __str__(self):
        return f"Commercial Details for {self.property}"


class MultiFamilyDetails(CommonFieldsModel):
    """Additional details specific to multifamily properties"""
    property = models.OneToOneField(
        Property,
        on_delete=models.CASCADE,
        related_name="multi_family_details"
    )
    
    # Unit Information
    total_units = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Total number of units"
    )
    studio_units = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Number of studio units"
    )
    one_bedroom_units = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Number of 1 bedroom units"
    )
    two_bedroom_units = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Number of 2 bedroom units"
    )
    three_bedroom_units = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Number of 3+ bedroom units"
    )
    
    # Building Information
    total_building_area = models.FloatField(
        blank=True,
        null=True,
        help_text="Total building area in square feet"
    )
    number_buildings = models.SmallIntegerField(
        blank=True,
        null=True,
        help_text="Number of buildings"
    )
    laundry_type = models.CharField(
        max_length=50,
        blank=True,
        choices=LaundryTypeChoices.choices,
        help_text="Type of laundry (in_unit, common_area, hookups_only, none)"
    )
    
    # Financial Information
    annual_gross_income = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Annual gross income"
    )
    annual_operating_expenses = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Annual operating expenses"
    )
    cap_rate = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Capitalization rate (as percentage)"
    )
    
    def __str__(self):
        return f"Multi-Family Details for {self.property}"
