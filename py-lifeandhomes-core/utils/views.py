from rest_framework.viewsets import ModelViewSet, GenericViewSet


class UUIDGenericViewSet(GenericViewSet):
    lookup_field = 'uuid'


class UUIDModelViewSet(ModelViewSet):
    lookup_field = 'uuid'
