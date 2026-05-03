"""
Custom storage backends for S3 integration with django-storages.
"""

from django.conf import settings
from storages.backends.s3boto3 import S3Boto3Storage


class StaticStorage(S3Boto3Storage):
    """Storage backend for static files in S3."""
    location = settings.AWS_LOCATION
    default_acl = "public-read"
    file_overwrite = False


class MediaStorage(S3Boto3Storage):
    """Storage backend for media files in S3."""
    location = settings.AWS_MEDIA_LOCATION
    default_acl = "public-read"
    file_overwrite = False


class PrivateMediaStorage(S3Boto3Storage):
    """Storage backend for private media files in S3."""
    location = "private"
    default_acl = "private"
    file_overwrite = False
    custom_domain = False
