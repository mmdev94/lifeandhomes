from rest_framework.pagination import LimitOffsetPagination


class UserPagination(LimitOffsetPagination):
    """
    Custom pagination class for user lists.
    """
    default_limit = 50
    max_limit = 100
