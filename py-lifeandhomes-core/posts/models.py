from django.db import models
from lifeandhomes.settings import AUTH_USER_MODEL
from utils.models import CommonFieldsModel  # Add this import


# Create your models here.
class Post(CommonFieldsModel, models.Model):
    title = models.CharField(max_length=255, unique=True)
    content = models.TextField()

    user = models.ForeignKey(
        AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="posts",
    )

    def __str__(self):
        return self.title
