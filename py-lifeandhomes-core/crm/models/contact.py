from django.db import models
from django.conf import settings

from utils.models import CommonFieldsModel


class ContactStatusChoices(models.TextChoices):
    NEW = "new", "New"
    QUALIFIED = "qualified", "Qualified"
    VIEWING = "viewing", "Viewing"
    NEGOTIATING = "negotiating", "Negotiating"
    CLOSED = "closed", "Closed"
    LOST = "lost", "Lost"


class Contact(CommonFieldsModel):
    """Contact model for tracking potential clients in the CRM system."""

    # Required fields
    name = models.CharField(max_length=255, help_text="Full name of the contact")
    status = models.CharField(
        max_length=20,
        choices=ContactStatusChoices.choices,
        default=ContactStatusChoices.NEW,
        help_text="Current status of the contact"
    )

    # Optional contact information
    email = models.EmailField(blank=True, null=True, help_text="Email address of the contact")
    phone = models.CharField(max_length=20, blank=True, null=True, help_text="Phone number of the contact")

    # Optional preference and requirement fields
    property_preferences = models.TextField(
        blank=True,
        null=True,
        help_text="Detailed property preferences and requirements"
    )
    budget_range = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="Budget range or price preference"
    )
    timeline = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="Timeline for property purchase or rental"
    )

    # Optional contact source tracking
    source_of_contact = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="How the contact was acquired (website, referral, etc.)"
    )
    referred_by = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="Who referred this contact"
    )

    # Agent assignment
    agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='contacts',
        help_text="Agent assigned to this contact"
    )

    class Meta:
        db_table = 'crm_contact'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.get_status_display()})"


class ContactChangeHistoryTypeChoices(models.TextChoices):
    STATUS_UPDATED = "status_updated", "Status Updated"
    EMAIL_UPDATED = "email_updated", "Email Updated"
    PHONE_UPDATED = "phone_updated", "Phone Updated"


class ContactChangeHistory(CommonFieldsModel):
    """Track status changes for contacts over time for reporting and audit purposes."""

    contact = models.ForeignKey(
        Contact,
        on_delete=models.CASCADE,
        related_name='change_history',
        help_text="Contact whose status changed"
    )

    change_type = models.CharField(max_length=50, choices=ContactChangeHistoryTypeChoices.choices)

    old_value = models.CharField(
        max_length=20,
        null=True,
        blank=True,
    )
    new_value = models.CharField(max_length=20)
    changed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='contact_status_changes',
        help_text="User who changed the status"
    )

    class Meta:
        db_table = 'crm_contact_change_history'
        ordering = ['-created_at']
        verbose_name = "Contact Change History Record"
        verbose_name_plural = "Contact Change History Records"

    def __str__(self):
        return f"{self.contact.name}: {self.old_value} → {self.new_value}"
