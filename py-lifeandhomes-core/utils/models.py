from django.db import models
from django.utils import timezone
from django_sqids import SqidsField


class CommonFieldsModel(models.Model):
    uuid = SqidsField(real_field_name="id")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class SoftDeleteModel(models.Model):
    is_deleted = models.BooleanField(
        default=False,
        help_text="Soft delete flag - True if this record is deleted"
    )
    deleted_at = models.DateTimeField(
        null=True,
        blank=True,
        help_text="When this record was soft deleted"
    )

    class Meta:
        abstract = True

    def delete(self, using=None, keep_parents=False, hard_delete=False):
        """
        Override the delete method to implement soft delete behavior.
        If hard_delete is True, the record is actually removed from the database.
        """
        if hard_delete:
            return super().delete(using=using, keep_parents=keep_parents)

        # Soft delete
        self.is_deleted = True
        self.deleted_at = timezone.now()
        self.save(using=using)
        return 1, {self._meta.label: 1}  # Return delete stats like parent method

    def restore(self, using=None):
        """
        Restore a soft-deleted record.
        """
        self.is_deleted = False
        self.deleted_at = None
        self.save(using=using)
        return self
