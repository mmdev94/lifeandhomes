from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema
from rest_framework import permissions
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.response import Response

from listings.serializers import ShowingSerializer
from utils.views import UUIDModelViewSet
from .models import Property, ResidentialDetails, LandDetails, CommercialDetails, MultiFamilyDetails
from .serializers import (
    PropertySerializer,
    PropertyCreateUpdateSerializer,
    ResidentialDetailsSerializer,
    LandDetailsSerializer,
    CommercialDetailsSerializer,
    MultiFamilyDetailsSerializer
)


class PropertyPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


class PropertyViewSet(UUIDModelViewSet):
    """
    A viewset for viewing and editing Property instances.
    Follows RESO standards and your established patterns.
    """
    queryset = Property.objects.prefetch_related(
        'residential_details',
        'land_details',
        'commercial_details',
        'multi_family_details'
    ).all()
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = PropertyPagination

    # Filtering, searching, and ordering configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'property_type', 'property_sub_type', 'unparsed_address', 'city', 'state_or_province',
        'postal_code', 'country', 'county_or_parish', 'lot_size_area', 'year_built',
        'bedrooms_total', 'bathrooms_total', 'bathrooms_half',
        'bathrooms_full', 'hoa_fee', 'hoa_fee_frequency', 'zoning_designation',
        'created_at', 'updated_at'
    )

    search_fields = ['unparsed_address', 'city', 'county_or_parish']

    ordering_fields = [
        'unparsed_address', 'city', 'state_or_province', 'postal_code', 'property_type',
        'property_sub_type', 'year_built', 'lot_size_area',
        'bedrooms_total', 'bathrooms_total', 'hoa_fee',
        'created_at', 'updated_at'
    ]
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return PropertyCreateUpdateSerializer
        return PropertySerializer

    @extend_schema(tags=['Properties'], operation_id='propertiesList')
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesCreate')
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesRetrieve')
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesUpdate')
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesPartialUpdate')
    def partial_update(self, request, *args, **kwargs):
        return super().partial_update(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesDestroy')
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)

    @extend_schema(tags=['Properties'], operation_id='propertiesResidentialDetails')
    @action(detail=True, methods=['get', 'post', 'put', 'patch', 'delete'])
    def residential_details(self, request, **kwargs):
        """Manage residential details for a property"""
        property_obj = self.get_object()

        if request.method == 'GET':
            try:
                details = property_obj.residential_details
                serializer = ResidentialDetailsSerializer(details)
                return Response(serializer.data)
            except ResidentialDetails.DoesNotExist:
                return Response({'detail': 'Residential details not found'}, status=404)

        elif request.method in ['POST', 'PUT', 'PATCH']:
            try:
                details = property_obj.residential_details
                partial = request.method == 'PATCH'
                serializer = ResidentialDetailsSerializer(details, data=request.data, partial=partial)
            except ResidentialDetails.DoesNotExist:
                serializer = ResidentialDetailsSerializer(data=request.data)

            if serializer.is_valid():
                serializer.save(property=property_obj)
                return Response(serializer.data)
            return Response(serializer.errors, status=400)

        elif request.method == 'DELETE':
            try:
                details = property_obj.residential_details
                details.delete()
                return Response(status=204)
            except ResidentialDetails.DoesNotExist:
                return Response({'detail': 'Residential details not found'}, status=404)

    @extend_schema(tags=['Properties'], operation_id='propertiesLandDetails')
    @action(detail=True, methods=['get', 'post', 'put', 'patch', 'delete'])
    def land_details(self, request, **kwargs):
        """Manage land details for a property"""
        property_obj = self.get_object()

        if request.method == 'GET':
            try:
                details = property_obj.land_details
                serializer = LandDetailsSerializer(details)
                return Response(serializer.data)
            except LandDetails.DoesNotExist:
                return Response({'detail': 'Land details not found'}, status=404)

        elif request.method in ['POST', 'PUT', 'PATCH']:
            try:
                details = property_obj.land_details
                partial = request.method == 'PATCH'
                serializer = LandDetailsSerializer(details, data=request.data, partial=partial)
            except LandDetails.DoesNotExist:
                serializer = LandDetailsSerializer(data=request.data)

            if serializer.is_valid():
                serializer.save(property=property_obj)
                return Response(serializer.data)
            return Response(serializer.errors, status=400)

        elif request.method == 'DELETE':
            try:
                details = property_obj.land_details
                details.delete()
                return Response(status=204)
            except LandDetails.DoesNotExist:
                return Response({'detail': 'Land details not found'}, status=404)

    @extend_schema(tags=['Properties'], operation_id='propertiesCommercialDetails')
    @action(detail=True, methods=['get', 'post', 'put', 'patch', 'delete'])
    def commercial_details(self, request, **kwargs):
        """Manage commercial details for a property"""
        property_obj = self.get_object()

        if request.method == 'GET':
            try:
                details = property_obj.commercial_details
                serializer = CommercialDetailsSerializer(details)
                return Response(serializer.data)
            except CommercialDetails.DoesNotExist:
                return Response({'detail': 'Commercial details not found'}, status=404)

        elif request.method in ['POST', 'PUT', 'PATCH']:
            try:
                details = property_obj.commercial_details
                partial = request.method == 'PATCH'
                serializer = CommercialDetailsSerializer(details, data=request.data, partial=partial)
            except CommercialDetails.DoesNotExist:
                serializer = CommercialDetailsSerializer(data=request.data)

            if serializer.is_valid():
                serializer.save(property=property_obj)
                return Response(serializer.data)
            return Response(serializer.errors, status=400)

        elif request.method == 'DELETE':
            try:
                details = property_obj.commercial_details
                details.delete()
                return Response(status=204)
            except CommercialDetails.DoesNotExist:
                return Response({'detail': 'Commercial details not found'}, status=404)

    @extend_schema(tags=['Properties'], operation_id='propertiesMultiFamilyDetails')
    @action(detail=True, methods=['get', 'post', 'put', 'patch', 'delete'])
    def multi_family_details(self, request, **kwargs):
        """Manage multi-family details for a property"""
        property_obj = self.get_object()

        if request.method == 'GET':
            try:
                details = property_obj.multi_family_details
                serializer = MultiFamilyDetailsSerializer(details)
                return Response(serializer.data)
            except MultiFamilyDetails.DoesNotExist:
                return Response({'detail': 'Multi-family details not found'}, status=404)

        elif request.method in ['POST', 'PUT', 'PATCH']:
            try:
                details = property_obj.multi_family_details
                partial = request.method == 'PATCH'
                serializer = MultiFamilyDetailsSerializer(details, data=request.data, partial=partial)
            except MultiFamilyDetails.DoesNotExist:
                serializer = MultiFamilyDetailsSerializer(data=request.data)

            if serializer.is_valid():
                serializer.save(property=property_obj)
                return Response(serializer.data)
            return Response(serializer.errors, status=400)

        elif request.method == 'DELETE':
            try:
                details = property_obj.multi_family_details
                details.delete()
                return Response(status=204)
            except MultiFamilyDetails.DoesNotExist:
                return Response({'detail': 'Multi-family details not found'}, status=404)

    @extend_schema(tags=['Properties'], operation_id='propertiesByListingId')
    @action(detail=False, methods=['get'], url_path='listing/(?P<listing_id>[^/.]+)')
    def by_listing_id(self, request, listing_id=None):
        """Retrieve a property by listing_id"""
        try:
            property_obj = self.get_queryset().get(listing_id=listing_id)
            serializer = self.get_serializer(property_obj)
            return Response(serializer.data)
        except Property.DoesNotExist:
            return Response({'detail': 'Property not found'}, status=404)

    @extend_schema(tags=['Properties'], operation_id='propertiesListShowings')
    @action(detail=True, methods=['get'], url_path='showings')
    def showings(self, request, **kwargs):
        """
        List all showings for a specific property.
        """
        prop = self.get_object()
        showings = prop.showings.select_related('listing', 'agent')
        showings = self.paginate_queryset(showings)
        serializer = ShowingSerializer(showings, many=True)
        return self.get_paginated_response(serializer.data)
