from rest_framework import serializers

from crm.models import Contact, Task, ContactChangeHistory, ContactChangeHistoryTypeChoices


class ContactChangeHistorySerializer(serializers.ModelSerializer):
    changed_by_name = serializers.CharField(source='changed_by.get_full_name', read_only=True)
    change_type_label = serializers.ReadOnlyField(source='get_change_type_display')

    class Meta:
        model = ContactChangeHistory
        fields = [
            'uuid',
            'created_at',
            'old_value',
            'new_value',
            'change_type',
            'change_type_label',
            'changed_by',
            'changed_by_name',
        ]
        read_only_fields = ['uuid', 'created_at']


class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = [
            'uuid',
            'created_at',
            'updated_at',
            'name',
            'status',
            'email',
            'phone',
            'source_of_contact',
            'referred_by',
            'property_preferences',
            'budget_range',
            'timeline',
        ]
        read_only_fields = ['uuid', 'created_at', 'updated_at']

    def update(self, instance, validated_data):
        """
        Update contact instance and create change history records for email, phone, and status changes.
        """
        # Track changes for fields we want to monitor
        tracked_fields = {
            'email': ContactChangeHistoryTypeChoices.EMAIL_UPDATED,
            'phone': ContactChangeHistoryTypeChoices.PHONE_UPDATED,
            'status': ContactChangeHistoryTypeChoices.STATUS_UPDATED,
        }

        changes_to_record = []

        # Check for changes in tracked fields
        for field_name, change_type in tracked_fields.items():
            if field_name in validated_data:
                old_value = getattr(instance, field_name)
                new_value = validated_data[field_name]

                # Only record if the value actually changed
                if old_value != new_value:
                    changes_to_record.append({
                        'change_type': change_type,
                        'old_value': old_value,
                        'new_value': new_value,
                    })

        # Update the instance
        updated_instance = super().update(instance, validated_data)

        # Create change history records
        user = self.context.get('request').user if self.context.get('request') else None

        for change in changes_to_record:
            ContactChangeHistory.objects.create(
                contact=updated_instance,
                change_type=change['change_type'],
                old_value=change['old_value'],
                new_value=change['new_value'],
                changed_by=user,
            )

        return updated_instance


class TaskSerializer(serializers.ModelSerializer):
    requires_context = True

    contact = serializers.CharField()
    contact_name = serializers.CharField(source='contact.name', read_only=True)
    completed_by_name = serializers.CharField(source='completed_by.get_full_name', read_only=True)
    is_overdue = serializers.ReadOnlyField()
    completed_by = serializers.ReadOnlyField(source='completed_by.uuid')

    class Meta:
        model = Task
        fields = [
            'uuid',
            'created_at',
            'updated_at',
            'contact',
            'contact_name',
            'title',
            'description',
            'due_date',
            'priority',
            'status',
            'task_type',
            'completed_at',
            'completed_by',
            'completed_by_name',
            'is_overdue',
        ]
        read_only_fields = ['uuid', 'created_at', 'updated_at', 'completed_at', 'is_overdue']

    def validate_contact(self, contact_uuid: str) -> Contact:
        """
        Validate that the contact exists and is not deleted.
        """
        try:
            return self.context['request'].user.contacts.get(uuid=contact_uuid)
        except Contact.DoesNotExist:
            raise serializers.ValidationError("Contact not found")

    def update(self, instance, validated_data):
        # If status is being changed to completed, auto-fill completed fields
        if validated_data.get('status') == 'completed' and instance.status != 'completed':
            from django.utils import timezone
            validated_data['completed_at'] = timezone.now()
            validated_data['completed_by'] = self.context['request'].user

        return super().update(instance, validated_data)

    def to_representation(self, instance: Task) -> dict:
        """
        Customize the representation of the Task instance.
        """
        representation = super().to_representation(instance)
        representation['contact'] = instance.contact.uuid if instance.contact else None
        return representation
