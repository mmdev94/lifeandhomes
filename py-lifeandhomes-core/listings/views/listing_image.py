from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response
from rest_framework import status

from listings.access_policies import ListingImageAccessPolicy
from listings.models import ListingImage
from listings.serializers.listing_image import ListingImageSerializer
from utils.views import UUIDModelViewSet


@extend_schema_view(
    list=extend_schema(tags=['Listings'], operation_id='listingImagesList'),
    retrieve=extend_schema(tags=['Listings'], operation_id='listingImagesRetrieve'),
    create=extend_schema(
        tags=['Listings'],
        operation_id='listingImagesCreate',
        description='Upload a new image for a listing. Supports multipart/form-data for file uploads.'
    ),
    update=extend_schema(tags=['Listings'], operation_id='listingImagesUpdate'),
    partial_update=extend_schema(tags=['Listings'], operation_id='listingImagesPartialUpdate'),
    destroy=extend_schema(tags=['Listings'], operation_id='listingImagesDestroy')
)
class ListingImageViewSet(UUIDModelViewSet):
    """
    ViewSet for managing listing images.
    Supports image upload via multipart/form-data.
    """
    queryset = ListingImage.objects.all()
    serializer_class = ListingImageSerializer
    permission_classes = (IsAuthenticated, ListingImageAccessPolicy)
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def create(self, request, *args, **kwargs):
        """
        Create a new listing image with enhanced validation and response.
        """
        serializer = self.get_serializer(data=request.data, context=dict(request=request))
        serializer.is_valid(raise_exception=True)

        # Perform the create operation
        listing_image = serializer.save()

        # Return the created image with all read-only fields populated
        response_serializer = self.get_serializer(listing_image)
        return Response(
            response_serializer.data,
            status=status.HTTP_201_CREATED
        )

    def get_queryset(self):
        """
        Optionally filter images by listing UUID.
        """
        queryset = ListingImage.objects.all()
        listing_uuid = self.request.query_params.get('listing', None)

        if listing_uuid:
            from listings.models import Listing
            try:
                listing = Listing.objects.get(uuid=listing_uuid)
                queryset = queryset.filter(listing=listing)
            except Listing.DoesNotExist:
                # Return empty queryset if listing doesn't exist
                queryset = queryset.none()

        return queryset.select_related('listing', 'uploaded_by').order_by('order', 'created_at')
