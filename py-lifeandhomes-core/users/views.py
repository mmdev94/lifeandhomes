from django.contrib.auth import get_user_model
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema, extend_schema_view
from rest_framework import viewsets, mixins
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from users.pagination import UserPagination
from users.permissions import IsAdmin
from users.serializers import CustomUserSerializer, CurrentUserSerializer
from users.serializers.user import AdminUserSerializer
from utils.views import UUIDGenericViewSet


class UsersViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = get_user_model().objects.all()
    serializer_class = CustomUserSerializer
    lookup_field = "uuid"  # Changed from "slug" to "uuid"

    @extend_schema(tags=['Users'], operation_id='usersList')
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @extend_schema(tags=['Users'], operation_id='usersRetrieve')
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(tags=['Users'], operation_id='currentUserRetrieve')
    @action(
        detail=False,
        methods=['get'],
        url_path='me',
        url_name='current_user',
        serializer_class=CurrentUserSerializer
    )
    def current_user(self, request, *args, **kwargs):
        """
        Retrieve the currently authenticated user.
        """
        # Fetch the user with role relationship to ensure it's included
        user = get_user_model().objects.select_related('role', 'permission').get(pk=request.user.pk)
        serializer = CurrentUserSerializer(user)
        return Response(serializer.data)


@extend_schema_view(
    list=extend_schema(tags=['Users'], operation_id='usersAdminList'),
    retrieve=extend_schema(tags=['Users'], operation_id='usersAdminRetrieve'),
    update=extend_schema(tags=['Users'], operation_id='usersAdminUpdate'),
    partial_update=extend_schema(tags=['Users'], operation_id='usersAdminPartialUpdate'),
)
class UsersAdminViewSet(
    UUIDGenericViewSet,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
):
    """
    Admin viewset for managing users with filtering, searching, and sorting capabilities.
    """
    queryset = get_user_model().objects.select_related('role', 'permission').all()
    serializer_class = AdminUserSerializer
    permission_classes = [IsAuthenticated, IsAdmin]

    # Filtering and sorting configuration
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = (
        'username', 'email', 'first_name', 'last_name',
        'is_active', 'is_staff', 'is_superuser',
        'date_joined', 'last_login', 'created_at', 'updated_at',
        'role', 'role__name', 'permission'
    )

    search_fields = ['username', 'email', 'first_name', 'last_name']

    ordering_fields = [
        'username', 'email', 'first_name', 'last_name',
        'date_joined', 'last_login', 'created_at', 'updated_at',
        'is_active', 'is_staff', 'is_superuser', 'failed_login_attempts'
    ]
    ordering = ['-created_at']
    pagination_class = UserPagination
