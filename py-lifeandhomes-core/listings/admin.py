from django.contrib import admin

from .models import Listing, ListingImage

admin.site.register(Listing)


@admin.register(ListingImage)
class ListingImageAdmin(admin.ModelAdmin):
    list_display = ('uuid', 'listing', 'image', 'thumbnail', 'is_primary', 'created_at', 'updated_at')
    search_fields = ('listing__listing_id', 'alt_text')
    list_filter = ('is_primary', 'category')
    readonly_fields = ('uuid', 'created_at', 'updated_at')

    def has_add_permission(self, request, obj=None):
        return False

    def thumbnail(self, obj):
        return obj.image.thumbnails.small.url if obj.image.thumbnails else None
