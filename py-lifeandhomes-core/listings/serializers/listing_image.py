from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import extend_schema_field
from rest_framework import serializers

from listings.models import ListingImage


class ListingImageSerializer(serializers.ModelSerializer):
    """
    Serializer for ListingImage model.
    """

    listing = serializers.CharField(source='listing.uuid', help_text="The UUID of the listing this image belongs to")
    image_url = serializers.URLField(source='image.url', read_only=True)
    thumbnail_url = serializers.URLField(source='image.thumbnails.small.url', read_only=True)
    image = serializers.ImageField(write_only=True, required=True, help_text='Image file to upload')

    class Meta:
        model = ListingImage
        fields = [
            'uuid',
            'created_at',
            'updated_at',
            'image',
            'image_url',
            'thumbnail_url',
            'category',
            'alt_text',
            'order',
            'is_primary',
            'listing',
            'uploaded_by'
        ]
        read_only_fields = ('uuid', 'created_at', 'updated_at', 'uploaded_by')

        extra_kwargs = {
            'image': {
                'write_only': True,
                'required': True,
                'help_text': 'Image file to upload'
            },
            'category': {
                'required': True,
                'help_text': 'Category of the image'
            },
            'alt_text': {
                'required': False,
                'help_text': 'Alternative text for accessibility'
            },
            'order': {
                'required': False,
                'help_text': 'Display order of the image'
            },
            'is_primary': {
                'required': False,
                'help_text': 'Whether this is the primary listing image'
            }
        }

    def validate_listing(self, listing_uuid: str) -> int:
        """
        Validate that the listing UUID exists and is valid.
        Returns the listing ID if valid.
        """
        from listings.models import Listing

        try:
            listing = Listing.objects.get(uuid=listing_uuid)
            return listing.id
        except Listing.DoesNotExist:
            raise serializers.ValidationError("Listing with this UUID does not exist.")

    def validate_image(self, value):
        """
        Validate the uploaded image file.
        """
        if not value:
            raise serializers.ValidationError("Image file is required.")

        # Check file size (limit to 10MB)
        if value.size > 10 * 1024 * 1024:
            raise serializers.ValidationError("Image file size cannot exceed 10MB.")

        # Check file type
        allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        if hasattr(value, 'content_type') and value.content_type not in allowed_types:
            raise serializers.ValidationError("Only JPEG, PNG, and WebP images are allowed.")

        return value

    def validate_is_primary(self, value):
        """
        Validate primary image setting.
        """
        if value:
            # Get the listing from the validated data
            listing_uuid = self.initial_data.get('listing')
            if listing_uuid:
                from listings.models import Listing
                try:
                    listing = Listing.objects.get(uuid=listing_uuid)
                    # Check if there's already a primary image for this listing
                    existing_primary = ListingImage.objects.filter(
                        listing=listing,
                        is_primary=True
                    ).exclude(uuid=getattr(self.instance, 'uuid', None))

                    if existing_primary.exists():
                        raise serializers.ValidationError(
                            "This listing already has a primary image. Only one primary image is allowed per listing."
                        )
                except Listing.DoesNotExist:
                    pass  # Will be caught by listing validation

        return value

    def create(self, validated_data):
        """
        Create a new listing image with the current user as uploader.
        """
        # Set the uploaded_by field to the current user
        validated_data['uploaded_by'] = self.context['request'].user

        return super().create(validated_data)

    @extend_schema_field(OpenApiTypes.BINARY)
    def to_internal_value(self, data):
        """Override to ensure proper schema generation"""
        return super().to_internal_value(data)
