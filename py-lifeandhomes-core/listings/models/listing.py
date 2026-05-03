from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models

from utils.models import CommonFieldsModel


class MLSStatusChoices(models.TextChoices):
    """RESO StandardStatus values"""
    ACTIVE = "Active", "Active"
    CONTINGENT = "Contingent", "Contingent"
    PENDING = "Pending", "Pending"
    SOLD = "Sold", "Sold"
    WITHDRAWN = "Withdrawn", "Withdrawn"
    EXPIRED = "Expired", "Expired"
    CANCELED = "Canceled", "Canceled"
    COMING_SOON = "Coming Soon", "Coming Soon"


class ListingAgreementTypeChoices(models.TextChoices):
    """RESO ListingAgreementType values"""
    EXCLUSIVE_RIGHT_TO_SELL = "Exclusive Right to Sell", "Exclusive Right to Sell"
    EXCLUSIVE_AGENCY = "Exclusive Agency", "Exclusive Agency"
    OPEN_LISTING = "Open Listing", "Open Listing"
    NET_LISTING = "Net Listing", "Net Listing"
    OTHER = "Other", "Other"


class Listing(CommonFieldsModel):
    # RESO Standard Fields - using your naming conventions
    listing_id = models.CharField(
        max_length=50,
        unique=True,
        help_text="RESO ListingId - MLS Number for human use"
    )

    # Pricing - RESO Names
    list_price = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        help_text="RESO ListPrice"
    )
    list_price_low = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="RESO ListPriceLow - for price ranges"
    )
    original_list_price = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="RESO OriginalListPrice"
    )

    # Status - RESO Names
    mls_status = models.CharField(
        max_length=50,
        choices=MLSStatusChoices.choices,
        default=MLSStatusChoices.ACTIVE,
        help_text="RESO MLSStatus"
    )
    status_change_timestamp = models.DateTimeField(
        blank=True,
        null=True,
        help_text="RESO StatusChangeTimestamp"
    )
    days_on_market = models.IntegerField(
        blank=True,
        null=True,
        help_text="RESO DaysOnMarket"
    )

    # Agent/Office relationships - using your ForeignKey pattern
    list_agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='listed_properties',
        help_text="RESO ListAgent - FK to User"
    )
    co_list_agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='co_listed_properties',
        help_text="RESO CoListAgent"
    )
    list_office = models.ForeignKey(
        'brokerages.Office',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='listed_properties',
        help_text="RESO ListOffice - FK to Office"
    )
    co_list_office = models.ForeignKey(
        'brokerages.Office',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='co_listed_properties',
        help_text="RESO CoListOffice"
    )

    # Marketing - RESO Names
    public_remarks = models.TextField(
        blank=True,
        help_text="RESO PublicRemarks"
    )
    private_remarks = models.TextField(
        blank=True,
        help_text="RESO PrivateRemarks"
    )

    # Important Dates - RESO Names
    list_date = models.DateField(help_text="RESO ListDate")
    expiration_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO ExpirationDate"
    )
    contract_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO ContractDate"
    )
    close_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO CloseDate"
    )
    cancellation_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO CancellationDate"
    )
    on_market_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO OnMarketDate"
    )
    off_market_date = models.DateField(
        blank=True,
        null=True,
        help_text="RESO OffMarketDate"
    )

    # Platform Features
    virtual_tour_uri = models.URLField(blank=True)
    property_website_uri = models.URLField(blank=True)

    # Compensation
    compensation_type = models.CharField(
        max_length=50,
        blank=True,
        help_text="How the buyer agent is compensated"
    )

    compensation_amount = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Buyer agent compensation"
    )

    # Showing instructions
    showing_instructions = models.TextField(
        blank=True,
        help_text="Instructions for showing the property"
    )
    showing_contact_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="Name of the person to contact for showings"
    )
    showing_contact_phone = models.CharField(
        max_length=20,
        blank=True,
        help_text="Phone number for showing contact"
    )

    # Syndication fields
    syndicate_to_public = models.BooleanField(
        default=True,
        help_text="Whether to syndicate this listing to public sites"
    )
    syndicate_to_broker = models.BooleanField(
        default=True,
        help_text="Whether to syndicate this listing to broker sites"
    )
    allow_automated_valuation = models.BooleanField(
        default=True,
        help_text="Whether to allow automated valuation of this property"
    )
    allow_third_party_comments = models.BooleanField(
        default=True,
        help_text="Whether to allow third-party comments on this listing"
    )
    listing_agreement_type = models.CharField(
        max_length=50,
        blank=True,
        choices=ListingAgreementTypeChoices.choices,
        help_text="Type of listing agreement (Exclusive Right to Sell, Exclusive Agency, Open Listing, etc.)"
    )

    # Foreign Keys
    listing_property = models.ForeignKey(
        'properties.Property',
        on_delete=models.CASCADE,
        related_name='listings',
        help_text="RESO ListingProperty - FK to Property"
    )

    class Meta:
        verbose_name = "Property"
        verbose_name_plural = "Properties"
        indexes = [
            models.Index(fields=['list_price']),
            models.Index(fields=['list_date']),
        ]
        ordering = ['-list_date']

    def save(
        self,
        force_insert = False,
        force_update = False,
        using = None,
        update_fields = None,
    ):
        """
        Override save method to ensure that only active listing is active for the same property.
        """
        if self.listing_property:
            active_listing_exists = self.listing_property.listings.filter(mls_status=MLSStatusChoices.ACTIVE).exists()

            if self.is_active and active_listing_exists:
                raise ValidationError("There can only be one active listing for a property at a time.")

        super().save(force_insert, force_update, using, update_fields)

    def __str__(self):
        return self.listing_id

    @property
    def is_active(self):
        """
        Check if the listing is currently active.
        """
        return self.mls_status == MLSStatusChoices.ACTIVE
