from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.permissions import IsAuthenticated

from crm.models import Lead
from crm.serializers import LeadSerializer, TaskSerializer, LeadChangeHistorySerializer
from utils.views import UUIDModelViewSet


class LeadPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


@extend_schema_view(
    list=extend_schema(tags=['Leads'], operation_id='leadsList'),
    retrieve=extend_schema(tags=['Leads'], operation_id='leadsRetrieve'),
    create=extend_schema(tags=['Leads'], operation_id='leadsCreate'),
    update=extend_schema(tags=['Leads'], operation_id='leadsUpdate'),
    partial_update=extend_schema(tags=['Leads'], operation_id='leadsPartialUpdate'),
    destroy=extend_schema(tags=['Leads'], operation_id='leadsDestroy'),
    tasks=extend_schema(tags=['Leads'], operation_id='leadsTasks', description="List all tasks for a specific lead.", responses={200: TaskSerializer(many=True)}),
    change_history=extend_schema(tags=['Leads'], operation_id='leadsChangeHistory', description="List change history for a specific lead.", responses={200: LeadChangeHistorySerializer(many=True)}),
)
class LeadViewSet(UUIDModelViewSet):
    permission_classes = (IsAuthenticated,)
    serializer_class = LeadSerializer
    queryset = Lead.objects.all()
    pagination_class = LeadPagination

    # Filtering, searching, and ordering configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'status', 'email', 'phone', 'created_at', 'updated_at'
    )

    search_fields = ['name', 'email', 'phone', 'property_preferences', 'budget_range', 'timeline']

    ordering_fields = [
        'name', 'status', 'email', 'phone', 'created_at', 'updated_at'
    ]
    ordering = ['-created_at']

    def perform_create(self, serializer):
        """
        Override to set the agent to the current user when creating a lead.
        """
        serializer.save(agent=self.request.user)

    @action(detail=True, methods=['get'], url_path='tasks')
    def tasks(self, request, **kwargs):
        """
        List all tasks for a specific lead.
        """
        lead = self.get_object()
        tasks = lead.tasks.select_related('completed_by')
        tasks = self.paginate_queryset(tasks)
        serializer = TaskSerializer(tasks, many=True, context={'request': request})
        return self.get_paginated_response(serializer.data)

    @action(detail=True, methods=['get'], url_path='change-history')
    def change_history(self, request, **kwargs):
        """
        List change history for a specific lead.
        """
        lead = self.get_object()
        history = lead.change_history.select_related('changed_by')
        history = self.paginate_queryset(history)
        serializer = LeadChangeHistorySerializer(history, many=True, context={'request': request})
        return self.get_paginated_response(serializer.data)
