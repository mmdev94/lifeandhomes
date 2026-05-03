from django.conf import settings
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db import models

from utils.models import CommonFieldsModel


class ShowingStatusChoices(models.TextChoices):
    """Choices for the status of a showing."""
    SCHEDULED = "Scheduled", "Scheduled"
    CONFIRMED = "Confirmed", "Confirmed"
    COMPLETED = "Completed", "Completed"
    CANCELED = "Canceled", "Canceled"
    NO_SHOW = "No Show", "No Show"


class ShowingTypeChoices(models.TextChoices):
    """Choices for the type of showing."""
    IN_PERSON = "In Person", "In Person"
    VIRTUAL = "Virtual", "Virtual"
    OPEN_HOUSE = "Open House", "Open House"
    BROKER_PREVIEW = "Broker Preview", "Broker Preview"


class Showing(CommonFieldsModel):
    """
    Model representing a showing of a property.
    This model is used to track showings, including the date, time, and any notes.
    """

    # Core Fields
    date = models.DateTimeField(
        help_text="The date and time of the showing"
    )
    duration = models.DurationField(
        help_text="Duration of the showing in minutes"
    )

    status = models.CharField(
        max_length=20,
        choices=ShowingStatusChoices.choices,
        default=ShowingStatusChoices.SCHEDULED,
        help_text="Current status of the showing"
    )

    type = models.CharField(
        max_length=20,
        choices=ShowingTypeChoices.choices,
        default=ShowingTypeChoices.IN_PERSON,
        help_text="Type of showing (In Person, Virtual, Open House, Broker Preview)"
    )

    # Agent/Client Fields
    agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='showings',
        help_text="The agent associated with this showing"
    )
    client_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="Name of the client for this showing"
    )
    client_phone = models.CharField(
        max_length=20,
        blank=True,
        help_text="Phone number of the client for this showing"
    )
    client_email = models.EmailField(
        blank=True,
        help_text="Email address of the client for this showing"
    )
    is_prequalified = models.BooleanField(
        default=False,
        help_text="Indicates if the client is prequalified for this showing"
    )

    # Feedback Fields
    feedback_requested = models.BooleanField(
        default=False,
        help_text="Indicates if feedback is requested from the client after the showing"
    )
    feedback_received = models.BooleanField(
        default=False,
        help_text="Indicates if feedback has been received from the client"
    )
    feedback_date = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Date and time when feedback was received"
    )
    property_condition_rating = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Rating of the property's condition (1-5 scale)"
    )
    location_rating = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Rating of the property's location (1-5 scale)"
    )
    price_rating = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Rating of the property's price (1-5 scale)"
    )
    overall_interest_rating = models.IntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Overall interest rating in the property (1-5 scale)"
    )
    likes = models.TextField(
        blank=True,
        help_text="What the client liked about the property"
    )
    dislikes = models.TextField(
        blank=True,
        help_text="What the client disliked about the property"
    )
    general_comments = models.TextField(
        blank=True,
        help_text="General comments from the client about the property"
    )
    interested_in_offers = models.BooleanField(
        default=False,
        help_text="Indicates if the client is interested in making an offer on the property"
    )
    followup_date = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Date and time for follow-up with the client after the showing"
    )

    # Access Instructions
    access_instructions = models.TextField(
        blank=True,
        help_text="Instructions for accessing the property during the showing"
    )
    lockbox_code = models.CharField(
        max_length=20,
        blank=True,
        help_text="Lockbox code for accessing the property"
    )
    notify_listing_agent = models.BooleanField(
        default=True,
        help_text="Indicates if the listing agent should be notified of this showing"
    )
    notify_seller = models.BooleanField(
        default=True,
        help_text="Indicates if the seller should be notified of this showing"
    )

    # Foreign Keys
    showing_property = models.ForeignKey(
        'properties.Property',
        on_delete=models.CASCADE,
        related_name='showings',
        help_text="The property associated with this showing"
    )

    listing = models.ForeignKey(
        'listings.Listing',
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name='showings',
        help_text="The listing associated with this showing"
    )

    def __str__(self):
        return f"Showing on {self.date}"
