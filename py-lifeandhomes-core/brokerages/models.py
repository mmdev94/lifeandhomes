# Create your models here.
from django.conf import settings
from django.db import models

from utils.managers import SoftDeleteManager, AllObjectsManager
from utils.models import CommonFieldsModel, SoftDeleteModel
from users.types import UserPermissions


class Office(CommonFieldsModel):
    """
    RESO Office Resource - Represents real estate brokerages/offices
    Follows RESO Data Dictionary standards for Office resource
    """
    
    # RESO Standard Fields
    office_mls_id = models.CharField(
        max_length=50, 
        unique=True,
        help_text="RESO OfficeMlsId - local MLS identifier"
    )
    office_name = models.CharField(
        max_length=255,
        help_text="RESO OfficeName - legal name of brokerage"
    )
    office_status = models.CharField(
        max_length=20,
        choices=[
            ('Active', 'Active'),
            ('Inactive', 'Inactive'),
        ],
        default='Active',
        help_text="RESO OfficeStatus"
    )
    
    # Contact Information - RESO Fields
    office_phone = models.CharField(
        max_length=20, 
        blank=True,
        help_text="RESO OfficePhone"
    )
    office_phone_ext = models.CharField(
        max_length=10,
        blank=True,
        help_text="RESO OfficePhoneExt"
    )
    office_fax = models.CharField(
        max_length=20,
        blank=True,
        help_text="RESO OfficeFax"
    )
    office_email = models.EmailField(
        blank=True,
        help_text="RESO OfficeEmail"
    )
    
    # Address Information - RESO Structure
    office_address1 = models.CharField(
        max_length=255, 
        blank=True,
        help_text="RESO OfficeAddress1"
    )
    office_address2 = models.CharField(
        max_length=255,
        blank=True,
        help_text="RESO OfficeAddress2"
    )
    office_city = models.CharField(
        max_length=100, 
        blank=True,
        help_text="RESO OfficeCity"
    )
    office_state_or_province = models.CharField(
        max_length=50, 
        blank=True,
        help_text="RESO OfficeStateOrProvince"
    )
    office_postal_code = models.CharField(
        max_length=20, 
        blank=True,
        help_text="RESO OfficePostalCode"
    )
    office_postal_code_plus4 = models.CharField(
        max_length=10,
        blank=True,
        help_text="RESO OfficePostalCodePlus4"
    )
    office_county_or_parish = models.CharField(
        max_length=100,
        blank=True,
        help_text="RESO OfficeCountyOrParish"
    )
    office_country = models.CharField(
        max_length=2,
        default='US',
        help_text="RESO OfficeCountry"
    )
    
    # Business Information
    office_type = models.CharField(
        max_length=50,
        choices=[
            ('Main Office', 'Main Office'),
            ('Branch Office', 'Branch Office'),
            ('Franchise', 'Franchise'),
            ('Independent', 'Independent'),
        ],
        blank=True,
        help_text="Type of office"
    )
    franchise_name = models.CharField(
        max_length=255,
        blank=True,
        help_text="Franchise brand name (e.g., Keller Williams, RE/MAX)"
    )
    
    # Online Presence
    office_website = models.URLField(
        blank=True,
        help_text="Office website URL"
    )
    social_media_facebook = models.URLField(blank=True)
    social_media_twitter = models.URLField(blank=True)
    social_media_instagram = models.URLField(blank=True)
    social_media_linkedin = models.URLField(blank=True)
    
    # Business Details
    license_number = models.CharField(
        max_length=50,
        blank=True,
        help_text="Office/Brokerage license number"
    )
    license_state = models.CharField(
        max_length=2,
        blank=True,
        help_text="State where office is licensed"
    )

    class Meta:
        verbose_name = "Office"
        verbose_name_plural = "Offices"
        indexes = [
            models.Index(fields=['office_status']),
            models.Index(fields=['office_city', 'office_state_or_province']),
            models.Index(fields=['franchise_name']),
        ]
        ordering = ['office_name']
    
    def __str__(self):
        return f"{self.office_name} ({self.office_mls_id})"
    
    @property
    def formatted_address(self):
        """Return formatted office address"""
        parts = [
            self.office_address1,
            self.office_address2,
        ]
        street = ', '.join([p for p in parts if p])
        
        city_state_zip = f"{self.office_city}, {self.office_state_or_province} {self.office_postal_code}".strip()
        
        if street and city_state_zip:
            return f"{street}, {city_state_zip}"
        elif city_state_zip:
            return city_state_zip
        else:
            return street or ""
    
    @property
    def is_franchise(self):
        """Check if this is a franchise office"""
        return bool(self.franchise_name)


class Broker(CommonFieldsModel, SoftDeleteModel):
    """
    RESO Member Resource (Broker role) - The principal broker who owns/manages an office
    Extends the RESO Member concept for broker-specific functionality
    """
    
    # RESO Standard Fields
    member_mls_id = models.CharField(
        max_length=50, 
        unique=True,
        help_text="RESO MemberMlsId - local MLS identifier"
    )
    member_status = models.CharField(
        max_length=20,
        choices=[
            ('Active', 'Active'),
            ('Inactive', 'Inactive'),
            ('Suspended', 'Suspended'),
            ('Terminated', 'Terminated'),
        ],
        default='Active',
        help_text="RESO MemberStatus"
    )

    # Personal Information - RESO Names
    member_first_name = models.CharField(
        max_length=100,
        help_text="RESO MemberFirstName"
    )
    member_middle_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="RESO MemberMiddleName"
    )
    member_last_name = models.CharField(
        max_length=100,
        help_text="RESO MemberLastName"
    )
    member_full_name = models.CharField(
        max_length=255,
        blank=True,
        help_text="RESO MemberFullName - computed or override"
    )
    member_name_suffix = models.CharField(
        max_length=20,
        blank=True,
        help_text="Jr., Sr., III, etc."
    )
    member_preferred_first_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="RESO MemberPreferredFirstName - nickname"
    )
    
    # Contact Information - RESO Names
    member_email = models.EmailField(
        help_text="RESO MemberEmail"
    )
    member_phone = models.CharField(
        max_length=20, 
        blank=True,
        help_text="RESO MemberPhone"
    )
    member_phone_ext = models.CharField(
        max_length=10,
        blank=True,
        help_text="RESO MemberPhoneExt"
    )
    member_mobile_phone = models.CharField(
        max_length=20, 
        blank=True,
        help_text="RESO MemberMobilePhone"
    )
    member_fax = models.CharField(
        max_length=20,
        blank=True,
        help_text="RESO MemberFax"
    )
    
    # Professional Information - RESO Names
    member_license_number = models.CharField(
        max_length=50, 
        blank=True,
        help_text="RESO MemberLicenseNumber"
    )
    member_license_state = models.CharField(
        max_length=2, 
        blank=True,
        help_text="RESO MemberLicenseState"
    )
    member_designations = models.CharField(
        max_length=255,
        blank=True,
        help_text="RESO MemberDesignations - CRS, GRI, etc."
    )
    member_nrds_id = models.CharField(
        max_length=50,
        blank=True,
        help_text="RESO MemberNrdsId - National REALTOR Database System ID"
    )
    
    # Broker-Specific Information
    broker_license_number = models.CharField(
        max_length=50,
        blank=True,
        help_text="Broker license number (may differ from sales license)"
    )
    years_experience = models.IntegerField(
        blank=True,
        null=True,
        help_text="Years of real estate experience"
    )
    specialties = models.TextField(
        blank=True,
        help_text="Broker specialties and expertise areas"
    )
    
    # Business Information
    business_name = models.CharField(
        max_length=255,
        blank=True,
        help_text="DBA or business name if different from office"
    )
    
    # Relationships
    office = models.OneToOneField(
        Office,
        on_delete=models.CASCADE,
        related_name='broker',
        help_text="The office this broker owns/manages"
    )
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='broker_profile',
        help_text="User account for login"
    )
    
    # Marketing & Social Media
    bio = models.TextField(
        blank=True,
        help_text="Professional bio for marketing"
    )
    photo_url = models.URLField(
        blank=True,
        help_text="URL to broker's headshot"
    )
    website_url = models.URLField(
        blank=True,
        help_text="Personal broker website"
    )
    social_media_facebook = models.URLField(blank=True)
    social_media_twitter = models.URLField(blank=True)
    social_media_instagram = models.URLField(blank=True)
    social_media_linkedin = models.URLField(blank=True)

    # Brokers have full permissions for now
    # You can create a BrokerPermissions class later if needed
    PERMISSIONS = [
        UserPermissions.CAN_CREATE_PROPERTIES,
        UserPermissions.CAN_EDIT_PROPERTIES,
        UserPermissions.CAN_DELETE_PROPERTIES,
        UserPermissions.CAN_CREATE_OFFICES,
        UserPermissions.CAN_VIEW_OFFICES,
        UserPermissions.CAN_EDIT_OWN_OFFICES,
        UserPermissions.CAN_DELETE_OWN_OFFICES,
        UserPermissions.CAN_MANAGE_AGENTS,
        UserPermissions.CAN_VIEW_BROKERS
    ]

    objects = SoftDeleteManager()  # Use the soft delete manager by default
    all_objects = AllObjectsManager()  # Manager to access all objects, including soft-deleted ones

    def save(self, *args, **kwargs):
        # Auto-generate full name if not provided
        if not self.member_full_name:
            name_parts = [
                self.member_first_name,
                self.member_middle_name,
                self.member_last_name,
                self.member_name_suffix
            ]
            self.member_full_name = ' '.join([p for p in name_parts if p])
        
        super().save(*args, **kwargs)
    
    class Meta:
        verbose_name = "Broker"
        verbose_name_plural = "Brokers"
        indexes = [
            models.Index(fields=['member_status']),
            models.Index(fields=['member_last_name', 'member_first_name']),
            models.Index(fields=['office']),
        ]
        ordering = ['member_last_name', 'member_first_name']
    
    def __str__(self):
        return f"{self.full_name} - {self.office.office_name}"
    
    @property
    def full_name(self):
        """Return formatted full name"""
        if self.member_full_name:
            return self.member_full_name
        
        name_parts = [
            self.member_first_name,
            self.member_middle_name,
            self.member_last_name,
            self.member_name_suffix
        ]
        return ' '.join([p for p in name_parts if p])
    
    @property
    def display_name(self):
        """Return preferred display name"""
        first_name = self.member_preferred_first_name or self.member_first_name
        return f"{first_name} {self.member_last_name}"
    
    @property
    def primary_phone(self):
        """Return the primary phone number"""
        return self.member_mobile_phone or self.member_phone
    
    @property
    def is_active(self):
        """Check if broker is active"""
        return self.member_status == 'Active'
