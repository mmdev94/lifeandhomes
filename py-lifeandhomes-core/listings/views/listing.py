from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.permissions import IsAuthenticated

from listings.access_policies import ListingAccessPolicy
from listings.models import Listing
from listings.serializers import ListingSerializer, ShowingSerializer
from utils.views import UUIDModelViewSet


class ListingPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


@extend_schema_view(
    list=extend_schema(tags=['Listings'], operation_id='listingsList'),
    retrieve=extend_schema(tags=['Listings'], operation_id='listingsRetrieve'),
    create=extend_schema(tags=['Listings'], operation_id='listingsCreate'),
    update=extend_schema(tags=['Listings'], operation_id='listingsUpdate'),
    partial_update=extend_schema(tags=['Listings'], operation_id='listingsPartialUpdate'),
    destroy=extend_schema(tags=['Listings'], operation_id='listingsDestroy'),
    showings=extend_schema(tags=['Listings'], operation_id='listingsShowings', description="List all showings for a specific listing.")
)
class ListingViewSet(UUIDModelViewSet):
    permission_classes = (IsAuthenticated, ListingAccessPolicy)
    serializer_class = ListingSerializer

    queryset = Listing.objects.select_related(
        "list_agent",
        "co_list_agent",
        "listing_property"
    )

    pagination_class = ListingPagination

    # Filtering, searching, and ordering configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'listing_id', 'list_price', 'mls_status', 'list_date', 'expiration_date',
        'days_on_market', 'list_agent', 'co_list_agent', 'list_office', 'co_list_office',
        'listing_property', 'created_at', 'updated_at'
    )

    search_fields = ['listing_id', 'public_remarks', 'private_remarks', 'listing_property__unparsed_address']

    ordering_fields = [
        'listing_id', 'list_price', 'original_list_price', 'mls_status',
        'list_date', 'expiration_date', 'days_on_market', 'status_change_timestamp',
        'created_at', 'updated_at'
    ]
    ordering = ['-created_at']

    @action(detail=True, methods=['get'], url_path='showings')
    def showings(self, request, **kwargs):
        """
        List all showings for a specific property.
        """
        listing = self.get_object()
        showings = listing.showings.select_related('listing', 'agent')
        showings = self.paginate_queryset(showings)
        serializer = ShowingSerializer(showings, many=True)
        return self.get_paginated_response(serializer.data)
