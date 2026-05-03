from django.db import models
from django.conf import settings

from utils.models import CommonFieldsModel


class TaskPriorityChoices(models.TextChoices):
    LOW = "low", "Low"
    MEDIUM = "medium", "Medium"
    HIGH = "high", "High"


class TaskStatusChoices(models.TextChoices):
    BACKLOG = "backlog", "Backlog"
    PENDING = "pending", "Pending"
    COMPLETED = "completed", "Completed"
    CANCELLED = "cancelled", "Cancelled"


class TaskTypeChoices(models.TextChoices):
    CALL = "call", "Call"
    EMAIL = "email", "Email"
    MEETING = "meeting", "Meeting"
    SHOWING = "showing", "Showing"
    FOLLOW_UP = "follow_up", "Follow Up"
    OTHER = "other", "Other"


class Task(CommonFieldsModel):
    """Task model for tracking activities and to-dos in the CRM system."""

    # Required fields
    contact = models.ForeignKey(
        'crm.Contact',
        on_delete=models.CASCADE,
        related_name='tasks',
        help_text="Contact associated with this task"
    )
    agent = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='assigned_tasks',
        help_text="Agent assigned to this task"
    )
    title = models.CharField(max_length=255, help_text="Title of the task")
    status = models.CharField(
        max_length=20,
        choices=TaskStatusChoices.choices,
        default=TaskStatusChoices.BACKLOG,
        help_text="Current status of the task"
    )

    # Optional fields
    description = models.TextField(
        blank=True,
        null=True,
        help_text="Detailed description of the task"
    )
    due_date = models.DateTimeField(
        blank=True,
        null=True,
        help_text="When this task is due"
    )
    priority = models.CharField(
        max_length=10,
        choices=TaskPriorityChoices.choices,
        default=TaskPriorityChoices.MEDIUM,
        blank=True,
        null=True,
        help_text="Priority level of the task"
    )
    task_type = models.CharField(
        max_length=20,
        choices=TaskTypeChoices.choices,
        blank=True,
        null=True,
        help_text="Type of task"
    )
    completed_at = models.DateTimeField(
        blank=True,
        null=True,
        help_text="When this task was completed"
    )
    completed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='completed_tasks',
        help_text="User who completed this task"
    )

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['status', 'priority']),
            models.Index(fields=['due_date']),
            models.Index(fields=['contact', 'status']),
            models.Index(fields=['agent', 'status']),
        ]

    def __str__(self):
        return f"{self.title} - {self.contact.name}"

    def mark_completed(self, completed_by_user):
        """Mark the task as completed by a specific user."""
        from django.utils import timezone

        self.status = TaskStatusChoices.COMPLETED
        self.completed_at = timezone.now()
        self.completed_by = completed_by_user
        self.save()

    @property
    def is_overdue(self):
        """Check if the task is overdue."""
        from django.utils import timezone

        if not self.due_date or self.status == TaskStatusChoices.COMPLETED:
            return False
        return timezone.now() > self.due_date
