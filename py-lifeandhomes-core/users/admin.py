from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from users.forms import CustomUserCreationForm, CustomUserChangeForm, PermissionForm
from users.models import CustomUser, Permission


class CustomUserAdmin(UserAdmin):
    add_form = CustomUserCreationForm
    form = CustomUserChangeForm
    model = CustomUser
    list_display = ("email", "is_staff", "is_active", "role")

    fieldsets = (
        (None, {"fields": ("username", "password")}),
        ("Personal info", {"fields": ("first_name", "last_name", "email")}),
        (
            "Permissions",
            {
                "fields": (
                    "is_active",
                    "is_staff",
                    "is_superuser",
                ),
            },
        ),
        ("Important dates", {"fields": ("last_login", "date_joined")}),
        ("Account Lockout", {"fields": ("failed_login_attempts", "locked_until")}),
        ("Role and Permission", {"fields": ("role", "permission")}),
        ("Stripe Info", {"fields": ("stripe_customer",)}),
    )

    readonly_fields = ("stripe_customer",)


admin.site.register(CustomUser, CustomUserAdmin)


@admin.register(Permission)
class PermissionAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "permissions")
    search_fields = ("name", "description", "permissions")
    ordering = ("name",)
    form = PermissionForm

    fieldsets = (
        (None, {"fields": ("name", "description")}),
        ("Permissions", {"fields": ("permissions",)}),
    )
