"""
Stripe webhook handlers for subscription events.
"""
import logging

import stripe
from django.conf import settings
from django.http import HttpResponse, HttpResponseBadRequest
from django.utils.decorators import method_decorator
from django.views import View
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

from subscriptions.stripe_service import StripeService

logger = logging.getLogger(__name__)

# Initialize Stripe with the appropriate key
if hasattr(settings, 'STRIPE_LIVE_MODE') and settings.STRIPE_LIVE_MODE:
    stripe.api_key = settings.STRIPE_LIVE_SECRET_KEY
    webhook_secret = getattr(settings, 'STRIPE_LIVE_WEBHOOK_SECRET', '')
else:
    stripe.api_key = settings.STRIPE_TEST_SECRET_KEY
    webhook_secret = getattr(settings, 'STRIPE_WEBHOOK_SECRET', '')


@method_decorator(csrf_exempt, name='dispatch')
@method_decorator(require_POST, name='dispatch')
class StripeWebhookView(View):
    """
    Handle Stripe webhook events.
    """

    def post(self, request):
        payload = request.body
        sig_header = request.META.get('HTTP_STRIPE_SIGNATURE')
        event = None

        try:
            # Verify webhook signature
            event = stripe.Webhook.construct_event(
                payload, sig_header, webhook_secret
            )
        except ValueError:
            # Invalid payload
            logger.error("Invalid payload in Stripe webhook")
            return HttpResponseBadRequest("Invalid payload")
        except stripe.error.SignatureVerificationError:
            # Invalid signature
            logger.error("Invalid signature in Stripe webhook")
            return HttpResponseBadRequest("Invalid signature")

        # Handle the event
        event_type = event['type']
        event_data = event['data']['object']

        try:
            if event_type == 'checkout.session.completed':
                self.handle_checkout_completed(event_data)
            elif event_type == 'customer.subscription.updated':
                self.handle_subscription_updated(event_data)
            elif event_type == 'customer.subscription.deleted':
                self.handle_subscription_deleted(event_data)
            elif event_type == 'invoice.payment_succeeded':
                self.handle_payment_succeeded(event_data)
            elif event_type == 'invoice.payment_failed':
                self.handle_payment_failed(event_data)
            else:
                logger.info(f"Unhandled Stripe event type: {event_type}")

            return HttpResponse(status=200)

        except Exception as e:
            logger.error(f"Error handling Stripe webhook {event_type}: {str(e)}")
            return HttpResponse(status=500)

    def handle_checkout_completed(self, session_data):
        """
        Handle successful checkout session completion.
        """
        logger.info(f"Processing checkout.session.completed for session {session_data['id']}")

        # Only handle subscription checkouts
        if session_data['mode'] != 'subscription':
            logger.info("Skipping non-subscription checkout session")
            return

        try:
            StripeService.handle_checkout_completed(session_data)
            logger.info(f"Successfully processed checkout completion for session {session_data['id']}")
        except Exception as e:
            logger.error(f"Error processing checkout completion: {str(e)}")
            raise

    def handle_subscription_updated(self, subscription_data):
        """
        Handle subscription updates.
        """
        logger.info(f"Processing customer.subscription.updated for subscription {subscription_data['id']}")

        try:
            StripeService.handle_subscription_updated(subscription_data)
            logger.info(f"Successfully processed subscription update for {subscription_data['id']}")
        except Exception as e:
            logger.error(f"Error processing subscription update: {str(e)}")
            raise

    def handle_subscription_deleted(self, subscription_data):
        """
        Handle subscription deletions/cancellations.
        """
        logger.info(f"Processing customer.subscription.deleted for subscription {subscription_data['id']}")

        try:
            StripeService.handle_subscription_deleted(subscription_data)
            logger.info(f"Successfully processed subscription deletion for {subscription_data['id']}")
        except Exception as e:
            logger.error(f"Error processing subscription deletion: {str(e)}")
            raise

    def handle_payment_succeeded(self, invoice_data):
        """
        Handle successful payment.
        """
        logger.info(f"Processing invoice.payment_succeeded for invoice {invoice_data['id']}")

        # If this is a subscription invoice, update the subscription
        if invoice_data.get('subscription'):
            try:
                subscription = stripe.Subscription.retrieve(invoice_data['subscription'])
                StripeService.handle_subscription_updated(subscription)
                logger.info(f"Updated subscription after successful payment for invoice {invoice_data['id']}")
            except Exception as e:
                logger.error(f"Error updating subscription after payment: {str(e)}")
                raise

    def handle_payment_failed(self, invoice_data):
        """
        Handle failed payment.
        """
        logger.info(f"Processing invoice.payment_failed for invoice {invoice_data['id']}")

        # If this is a subscription invoice, update the subscription status
        if invoice_data.get('subscription'):
            try:
                subscription = stripe.Subscription.retrieve(invoice_data['subscription'])
                StripeService.handle_subscription_updated(subscription)
                logger.info(f"Updated subscription after failed payment for invoice {invoice_data['id']}")
            except Exception as e:
                logger.error(f"Error updating subscription after failed payment: {str(e)}")
                raise
