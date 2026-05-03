from django import forms
from django.contrib.auth.forms import AdminUserCreationForm, UserChangeForm
from users.models import CustomUser, Permission
from users.types import UserPermissions


class CustomUserCreationForm(AdminUserCreationForm):
    class Meta:
        model = CustomUser
        fields = ("email",)


class CustomUserChangeForm(UserChangeForm):
    class Meta:
        model = CustomUser
        fields = ("email",)


class ListBoxWidget(forms.SelectMultiple):
    def __init__(self, choices=(), attrs=None):
        default_attrs = {'size': '10'}  # controls height
        if attrs:
            default_attrs.update(attrs)
        super().__init__(attrs=default_attrs, choices=choices)


class PermissionForm(forms.ModelForm):
    class Meta:
        model = Permission
        fields = ("name", "description", "permissions")

    permissions = forms.MultipleChoiceField(
        widget=ListBoxWidget,
        choices=UserPermissions.choices,
        label="Permissions",
        help_text="Select the permissions to assign to the user.",
    )
