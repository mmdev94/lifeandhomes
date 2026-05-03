"""
URL configuration for lifeandhomes project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_http_methods

from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView
from rest_framework.routers import DefaultRouter
from django.http import JsonResponse

from brokerages.views import OfficeViewSet, BrokerViewSet
from crm.views import ContactViewSet, TaskViewSet
from listings.views.listing_image import ListingImageViewSet
from listings.views.showing import ShowingViewSet
from posts.views import PostsViewSet
from subscriptions.webhooks import StripeWebhookView
from users.views import UsersViewSet, UsersAdminViewSet
from listings.views import ListingViewSet
from properties.views import PropertyViewSet

# Create a router and register our viewset with it.
router = DefaultRouter()
router.register(r"posts", PostsViewSet, basename="posts")  # /api/v1/posts
router.register(r"users", UsersViewSet, basename="users")  # /api/v1/users
router.register(r'admin/users', UsersAdminViewSet, basename="admin-users"),  # /api/v1/admin/users
router.register(r"listings", ListingViewSet, basename='listings')  # /api/v1/listings
router.register(r"listing-images", ListingImageViewSet, basename='listing-images')  # /api/v1/listing-images
router.register(r"showings", ShowingViewSet, basename='showings')  # /api/v1/showings
router.register(r"properties", PropertyViewSet, basename='properties')  # /api/v1/properties
router.register(r'offices', OfficeViewSet, basename='offices')  # /api/v1/offices
router.register(r'brokers', BrokerViewSet, basename='brokers')  # /api/v1/brokers
router.register(r"contacts", ContactViewSet, basename='contacts')  # /api/v1/contacts
router.register(r"tasks", TaskViewSet, basename='tasks')  # /api/v1/tasks


@ensure_csrf_cookie
@require_http_methods(["GET"])
def get_csrf_token(request):
    return JsonResponse({'detail': 'CSRF cookie set'})


urlpatterns = [
    path(r"health-check/", include("health_check.urls")),
    path("admin/", admin.site.urls),
    path("api/v1/csrf/", get_csrf_token, name="csrf"),
    path("api/v1/", include(router.urls)),
    path("auth/", include("rest_framework.urls")),
    path("api/v1/auth/", include("dj_rest_auth.urls")),
    path("api/v1/auth/registration/", include("dj_rest_auth.registration.urls")),
    path("accounts/", include("allauth.urls")),
    path("_allauth/", include("allauth.headless.urls")),

    path("stripe/webhook/", StripeWebhookView.as_view(), name="stripe-webhook"),

    # Swagger URLs with session authentication
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/schema/swagger-ui/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/schema/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]
