from django.db import models

from utils.models import CommonFieldsModel


class Role(CommonFieldsModel):
    name = models.CharField(
        max_length=100,
        unique=True,
        help_text="Name of the role"
    )

    def __str__(self):
        return self.name
