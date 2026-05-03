from django.conf import settings
from django.db import models
from thumbnails.fields import ImageField

from utils.models import CommonFieldsModel


class ListingImageCategoryChoices(models.TextChoices):
    EXTERIOR_FRONT = 'exterior_front', 'Exterior Front'
    EXTERIOR_BACK = 'exterior_back', 'Exterior Back'
    EXTERIOR_SIDE = 'exterior_side', 'Exterior Side'
    STREET_VIEW = 'street_view', 'Street View'
    AERIAL = 'aerial', 'Aerial View'

    # Interior - Main Areas
    KITCHEN = 'kitchen', 'Kitchen'
    LIVING_ROOM = 'living_room', 'Living Room'
    DINING_ROOM = 'dining_room', 'Dining Room'
    FAMILY_ROOM = 'family_room', 'Family Room'
    FOYER = 'foyer', 'Foyer/Entry'

    # Private Areas
    MASTER_BEDROOM = 'master_bedroom', 'Master Bedroom'
    BEDROOM = 'bedroom', 'Bedroom'
    MASTER_BATHROOM = 'master_bathroom', 'Master Bathroom'
    BATHROOM = 'bathroom', 'Bathroom'
    CLOSET = 'closet', 'Closet/Storage'

    # Utility & Special
    GARAGE = 'garage', 'Garage'
    BASEMENT = 'basement', 'Basement'
    LAUNDRY = 'laundry', 'Laundry Room'
    OFFICE = 'office', 'Office/Study'
    POOL = 'pool', 'Pool'
    PATIO = 'patio', 'Patio/Deck'
    YARD = 'yard', 'Yard/Landscaping'

    # Other
    AMENITY = 'amenity', 'Amenity'
    VIEW = 'view', 'View'
    OTHER = 'other', 'Other'


class ListingImage(CommonFieldsModel):
    """
    Model representing an image associated with a listing.
    """

    image = ImageField(pregenerated_sizes=['small'], help_text="Image file for the listing. This field uses thumbnails for optimized storage and display.")

    category = models.CharField(
        max_length=50,
        choices=ListingImageCategoryChoices.choices,
        help_text="Category of the image."
    )

    alt_text = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        help_text="Alternative text for the image, used for accessibility"
    )

    order = models.PositiveIntegerField(
        default=1,
        help_text="Order of the image in the listing, used for display purposes"
    )

    is_primary = models.BooleanField(
        default=False,
        help_text="Indicates if this image is the cover image for the listing"
    )

    # Foreign Key
    listing = models.ForeignKey('listings.Listing', related_name='images', on_delete=models.CASCADE, help_text="The listing this image belongs to")

    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        related_name='uploaded_listing_images',
        on_delete=models.CASCADE,
        help_text="The user who uploaded this image"
    )
