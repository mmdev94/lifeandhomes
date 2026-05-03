from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema_view, extend_schema
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import LimitOffsetPagination
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from crm.models import Task
from crm.serializers import TaskSerializer
from utils.views import UUIDModelViewSet


class TaskPagination(LimitOffsetPagination):
    default_limit = 20
    max_limit = 100


@extend_schema_view(
    list=extend_schema(tags=['Tasks'], operation_id='tasksList'),
    retrieve=extend_schema(tags=['Tasks'], operation_id='tasksRetrieve'),
    create=extend_schema(tags=['Tasks'], operation_id='tasksCreate'),
    update=extend_schema(tags=['Tasks'], operation_id='tasksUpdate'),
    partial_update=extend_schema(tags=['Tasks'], operation_id='tasksPartialUpdate'),
    destroy=extend_schema(tags=['Tasks'], operation_id='tasksDestroy'),
    mark_completed=extend_schema(tags=['Tasks'], operation_id='tasksMarkCompleted', description="Mark a task as completed.")
)
class TaskViewSet(UUIDModelViewSet):
    permission_classes = (IsAuthenticated,)
    serializer_class = TaskSerializer

    queryset = Task.objects.select_related(
        'contact',
        'agent',
        'completed_by'
    )

    pagination_class = TaskPagination

    # Filtering, searching, and ordering configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'contact', 'agent', 'status', 'priority', 'task_type', 'due_date',
        'completed_by', 'created_at', 'updated_at'
    )

    search_fields = ['title', 'description', 'contact__name', 'agent__first_name', 'agent__last_name']

    ordering_fields = [
        'title', 'status', 'priority', 'task_type', 'due_date', 'completed_at',
        'created_at', 'updated_at'
    ]
    ordering = ['-created_at']

    def perform_create(self, serializer):
        """
        Override to set the agent to the current user when creating a task.
        """
        serializer.save(agent=self.request.user)

    def get_queryset(self):
        """
        Optionally filter tasks by contact or agent from query parameters.
        """
        queryset = super().get_queryset()

        # Filter by contact if specified
        contact_uuid = self.request.query_params.get('contact', None)
        if contact_uuid is not None:
            queryset = queryset.filter(contact__uuid=contact_uuid)

        # Filter by agent if specified
        agent_uuid = self.request.query_params.get('agent', None)
        if agent_uuid is not None:
            queryset = queryset.filter(agent__uuid=agent_uuid)

        # Filter by overdue tasks
        overdue = self.request.query_params.get('overdue', None)
        if overdue and overdue.lower() == 'true':
            from django.utils import timezone
            queryset = queryset.filter(
                due_date__lt=timezone.now(),
                status__in=['backlog', 'pending']
            )

        return queryset

    @action(detail=True, methods=['post'], url_path='mark-completed')
    def mark_completed(self, request, **kwargs):
        """
        Mark a task as completed by the current user.
        """
        task = self.get_object()
        task.mark_completed(request.user)
        serializer = self.get_serializer(task, context={'request': request})
        return Response(serializer.data)
