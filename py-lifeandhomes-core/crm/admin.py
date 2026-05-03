from django.contrib import admin

from .models import Contact, Task, ContactChangeHistory

admin.site.register(Contact)
admin.site.register(Task)
admin.site.register(ContactChangeHistory)
