import logging

from django.db.models.signals import post_save
from django.dispatch import receiver

from subscriptions.stripe_service import StripeService
from users.models import CustomUser

logger = logging.getLogger(__name__)


@receiver(post_save, sender=CustomUser)
def sync_stripe_customer(sender, instance: CustomUser, created: bool, **kwargs):
    """
    Signal to create or update Stripe customer when a user is created or updated.
    """
    service = StripeService()
    try:
        service.sync_user_with_customer(instance)

    except Exception as e:
        logger.error(f"Failed to sync Stripe customer for user {instance.id}: {e}")
