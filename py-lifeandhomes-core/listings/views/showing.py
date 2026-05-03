from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.permissions import IsAuthenticated

from listings.models import Showing
from listings.serializers import ShowingSerializer
from utils.views import UUIDModelViewSet


class ShowingPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


@extend_schema_view(
    list=extend_schema(tags=['Showings'], operation_id='showingsList'),
    retrieve=extend_schema(tags=['Showings'], operation_id='showingsRetrieve'),
    create=extend_schema(tags=['Showings'], operation_id='showingsCreate'),
    update=extend_schema(tags=['Showings'], operation_id='showingsUpdate'),
    partial_update=extend_schema(tags=['Showings'], operation_id='showingsPartialUpdate'),
    destroy=extend_schema(tags=['Showings'], operation_id='showingsDestroy'),
)
class ShowingViewSet(UUIDModelViewSet):
    permission_classes = (IsAuthenticated,)  # You may want to add a ShowingAccessPolicy
    serializer_class = ShowingSerializer
    queryset = Showing.objects.select_related("showing_property", "listing", "agent")
    pagination_class = ShowingPagination

    # Filtering and sorting configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'date', 'duration', 'status', 'type', 'agent', 'client_name',
        'showing_property', 'listing', 'created_at', 'updated_at'
    )

    search_fields = [
        'client_name', 'notes', 'showing_property__unparsed_address',
        'listing__listing_id', 'listing__public_remarks'
    ]

    ordering_fields = [
        'date', 'duration', 'status', 'type', 'agent__username',
        'client_name', 'created_at', 'updated_at'
    ]

    ordering = ['-created_at']
