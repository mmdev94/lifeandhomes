from rest_framework import serializers
from django.contrib.auth import get_user_model

from posts.models import Post


class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = (
            "id",
            "title",
            "content",
            "user",
        )
        read_only_fields = ("id", "user")
