from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.permissions import IsAuthenticated

from crm.models import Contact
from crm.serializers import ContactSerializer, TaskSerializer, ContactChangeHistorySerializer
from utils.views import UUIDModelViewSet


class ContactPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


@extend_schema_view(
    list=extend_schema(tags=['Contacts'], operation_id='contactsList'),
    retrieve=extend_schema(tags=['Contacts'], operation_id='contactsRetrieve'),
    create=extend_schema(tags=['Contacts'], operation_id='contactsCreate'),
    update=extend_schema(tags=['Contacts'], operation_id='contactsUpdate'),
    partial_update=extend_schema(tags=['Contacts'], operation_id='contactsPartialUpdate'),
    destroy=extend_schema(tags=['Contacts'], operation_id='contactsDestroy'),
    tasks=extend_schema(tags=['Contacts'], operation_id='contactsTasks', description="List all tasks for a specific contact.", responses={200: TaskSerializer(many=True)}),
    change_history=extend_schema(tags=['Contacts'], operation_id='contactsChangeHistory', description="List change history for a specific contact.", responses={200: ContactChangeHistorySerializer(many=True)}),
)
class ContactViewSet(UUIDModelViewSet):
    permission_classes = (IsAuthenticated,)
    serializer_class = ContactSerializer
    pagination_class = ContactPagination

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

    def get_queryset(self):
        """
        Override to filter contacts by the current user.
        """
        return Contact.objects.filter(agent=self.request.user)

    def perform_create(self, serializer):
        """
        Override to set the agent to the current user when creating a contact.
        """
        serializer.save(agent=self.request.user)

    @action(detail=True, methods=['get'], url_path='tasks')
    def tasks(self, request, **kwargs):
        """
        List all tasks for a specific contact.
        """
        contact = self.get_object()
        tasks = contact.tasks.select_related('completed_by')
        tasks = self.paginate_queryset(tasks)
        serializer = TaskSerializer(tasks, many=True, context={'request': request})
        return self.get_paginated_response(serializer.data)

    @action(detail=True, methods=['get'], url_path='change-history')
    def change_history(self, request, **kwargs):
        """
        List change history for a specific contact.
        """
        contact = self.get_object()
        history = contact.change_history.select_related('changed_by')
        history = self.paginate_queryset(history)
        serializer = ContactChangeHistorySerializer(history, many=True, context={'request': request})
        return self.get_paginated_response(serializer.data)
