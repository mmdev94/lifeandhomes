from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework import mixins
from rest_framework.permissions import IsAuthenticated

from utils.views import UUIDModelViewSet, UUIDGenericViewSet
from .access_policies import OfficeAccessPolicy, BrokerAccessPolicy
from .models import Office, Broker
from .serializers import OfficeSerializer, BrokerSerializer


@extend_schema_view(
    list=extend_schema(tags=['Offices'], operation_id='officesList', description='List offices'),
    create=extend_schema(tags=['Offices'], operation_id='officesCreate', description='Create a new office'),
    retrieve=extend_schema(tags=['Offices'], operation_id='officesRetrieve', description='Retrieve an office by UUID'),
    update=extend_schema(tags=['Offices'], operation_id='officesUpdate', description='Update an office by UUID'),
    partial_update=extend_schema(tags=['Offices'], operation_id='officesPartialUpdate', description='Partially update an office by UUID'),
    destroy=extend_schema(tags=['Offices'], operation_id='officesDestroy', description='Delete an office by UUID'),
)
class OfficeViewSet(UUIDModelViewSet):
    """
    ViewSet for viewing and editing Office instances.
    """
    queryset = Office.objects.all()
    serializer_class = OfficeSerializer
    permission_classes = [IsAuthenticated, OfficeAccessPolicy]


@extend_schema_view(
    list=extend_schema(tags=['Brokers'], operation_id='brokersList', description='List brokers'),
    create=extend_schema(tags=['Brokers'], operation_id='brokersCreate', description='Create a new broker'),
    retrieve=extend_schema(tags=['Brokers'], operation_id='brokersRetrieve', description='Retrieve a broker by UUID'),
    update=extend_schema(tags=['Brokers'], operation_id='brokersUpdate', description='Update a broker by UUID'),
    partial_update=extend_schema(tags=['Brokers'], operation_id='brokersPartialUpdate', description='Partially update a broker by UUID'),
    destroy=extend_schema(tags=['Brokers'], operation_id='brokersDestroy', description='Delete a broker by UUID'),
)
class BrokerViewSet(
    UUIDGenericViewSet,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin
):
    """
    ViewSet for viewing, editing, and deleting Broker instances.
    """
    queryset = Broker.objects.all()
    serializer_class = BrokerSerializer
    permission_classes = (IsAuthenticated, BrokerAccessPolicy)

    def get_queryset(self):
        queryset = super().get_queryset()
        # Example of filtering by query parameters
        member_status = self.request.query_params.get('status', None)
        if member_status:
            queryset = queryset.filter(member_status=member_status)
        return queryset
