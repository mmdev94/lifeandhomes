from rest_framework import viewsets
from drf_spectacular.utils import extend_schema
from rest_framework.permissions import IsAuthenticated

from utils.permissions import IsOwner

from posts.models import Post
from posts.serializers import PostSerializer


class PostsViewSet(viewsets.ModelViewSet):
    """
    A viewset for viewing and editing Post instances.
    """

    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [IsAuthenticated, IsOwner]
    lookup_field = "uuid"  # Changed from "slug" to "uuid"

    @extend_schema(tags=['Posts'], operation_id='postsList')
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @extend_schema(tags=['Posts'], operation_id='postsCreate')
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @extend_schema(tags=['Posts'], operation_id='postsRetrieve')
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    @extend_schema(tags=['Posts'], operation_id='postsUpdate')
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @extend_schema(tags=['Posts'], operation_id='postsPartialUpdate')
    def partial_update(self, request, *args, **kwargs):
        return super().partial_update(request, *args, **kwargs)

    @extend_schema(tags=['Posts'], operation_id='postsDestroy')
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user
        )  # Automatically set the user to the logged-in user
