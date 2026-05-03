"""
Stripe integration service for handling subscription operations.
"""
import json
import logging
from typing import Any, Optional

import djstripe.models
import stripe
from django.conf import settings
from django.contrib.auth import get_user_model
from djstripe.models import Customer, Subscription, Price
from stripe.checkout import Session

User = get_user_model()
logger = logging.getLogger(__name__)

# Initialize Stripe with the appropriate key
if hasattr(settings, 'STRIPE_LIVE_MODE') and settings.STRIPE_LIVE_MODE:
    stripe.api_key = settings.STRIPE_LIVE_SECRET_KEY
else:
    stripe.api_key = settings.STRIPE_TEST_SECRET_KEY


class StripeService:
    """Service class for Stripe operations."""

    PRICES = [
        {
            'id': 'price_1ReU8wD8mRiyh28IqihKIy9i',
            'product': 'prod_SZdP0vehiLgTkr'
        },
        {
            'id': 'price_1ReU7VD8mRiyh28I4jEeWawv',
            'product': 'prod_SZdOp2WpS2yvxX'
        },
        {
            'id': 'price_1ReU6cD8mRiyh28IciAvvUxx',
            'product': 'prod_SZdNizyscqeFT3'
        },
        {
            'id': 'price_1RcE1vD8mRiyh28IKOEMc8pp',
            'product': 'prod_SXIdWd8dQnCTnF'
        }
    ]

    @staticmethod
    def sync_user_with_customer(user: User) -> Customer:
        """
        Sync the user with their Stripe customer.
        If the user already has a Stripe customer, return it.
        If the user has a Stripe customer but it does not exist in the database,
        create a new dj-stripe customer from the Stripe API.
        This method ensures that the user is always associated with a valid Stripe customer.
        """

        if user.stripe_customer:
            return user.stripe_customer

        try:

            # Check if a dj-stripe customer exists for the user email
            djstripe_customer = Customer.objects.filter(email=user.email).first()

            if not djstripe_customer:
                # Get Stripe API customers by email
                stripe_customers = stripe.Customer.list(email=user.email, limit=1)

                if stripe_customers.data:
                    # If a Stripe customer exists, sync it to the database
                    stripe_customer = stripe_customers.data[0]

                else:
                    # Create new Stripe customer via the Stripe API
                    stripe_customer = stripe.Customer.create(
                        email=user.email,
                        name=f"{user.first_name} {user.last_name}".strip() or user.email,
                        metadata={
                            'user_id': user.id,
                            'user_email': user.email
                        }
                    )

                # Sync the Stripe customer to the database
                djstripe_customer = djstripe.models.Customer.sync_from_stripe_data(stripe_customer)

            # Associate the dj-stripe customer with the user
            user.stripe_customer = djstripe_customer
            user.save()
            logger.info(f"Created Stripe customer {djstripe_customer.id} for user {user.id}")
            return djstripe_customer

        except Exception as e:
            logger.error(f"Error creating Stripe customer for user {user.id}: {str(e)}")
            raise

    @classmethod
    def create_checkout_session(
        cls,
        user: User,
        price_id: str,
        success_url: str,
        cancel_url: str
    ) -> Session:
        """
        Create a Stripe checkout session for subscription.
        """
        customer = cls.sync_user_with_customer(user)

        try:
            checkout_session = stripe.checkout.Session.create(
                customer=customer.id,
                payment_method_types=['card'],
                line_items=[{
                    'price': price_id,
                    'quantity': 1,
                }],
                mode='subscription',
                success_url=success_url,
                cancel_url=cancel_url,
                allow_promotion_codes=True,
                billing_address_collection='required',
                metadata={
                    'user_id': user.id,
                    'price_id': price_id,
                }
            )

            logger.info(f"Created checkout session {checkout_session.id} for user {user.id}")
            return checkout_session

        except Exception as e:
            logger.error(f"Error creating checkout session for user {user.id}: {str(e)}")
            raise

    @classmethod
    def get_or_create_portal_configuration(cls) -> str:
        """
        Get existing portal configuration or create a new one.
        Returns the configuration ID.
        """
        try:
            # List existing configurations
            configurations = stripe.billing_portal.Configuration.list(limit=1)

            if configurations.data:
                config_id = configurations.data[0].id
                logger.info(f"Using existing portal configuration: {config_id}")
                return config_id

            products = [{'product': price['product'], 'prices': [price['id']]} for price in cls.PRICES]

            # Create new configuration if none exists
            configuration = stripe.billing_portal.Configuration.create(
                features={
                    'customer_update': {
                        'allowed_updates': ['email', 'name', 'phone', 'address', 'tax_id'],
                        'enabled': True
                    },
                    'invoice_history': {
                        'enabled': True
                    },
                    'payment_method_update': {
                        'enabled': True
                    },
                    'subscription_cancel': {
                        'enabled': True,
                        'mode': 'at_period_end',
                        'cancellation_reason': {
                            'enabled': True,
                            'options': [
                                'too_expensive',
                                'missing_features',
                                'switched_service',
                                'unused',
                                'other'
                            ]
                        }
                    },
                    'subscription_pause': {
                        'enabled': False  # Disable pause functionality
                    },
                    'subscription_update': {
                        'enabled': True,
                        'default_allowed_updates': ['price', 'promotion_code'],
                        # 'proration_behavior': 'create_prorations',
                        'products': products
                    }
                },
                business_profile={
                    'headline': 'Manage your subscription',
                    'privacy_policy_url': f"{getattr(settings, 'FRONTEND_URL', 'https://lifeandhomes.com')}/privacy",
                    'terms_of_service_url': f"{getattr(settings, 'FRONTEND_URL', 'https://lifeandhomes.com')}/terms"
                }
            )

            logger.info(f"Created new portal configuration: {configuration.id}")
            return configuration.id

        except Exception as e:
            logger.error(f"Error managing portal configuration: {str(e)}")
            raise

    @classmethod
    def create_portal_session(cls, user: User, return_url: str) -> stripe.billing_portal.Session:
        """
        Create a Stripe billing portal session for subscription management.
        """

        try:
            customer = cls.sync_user_with_customer(user)
            configuration_id = cls.get_or_create_portal_configuration()

            portal_session = stripe.billing_portal.Session.create(
                customer=customer.id,
                return_url=return_url,
                configuration=configuration_id
            )

            logger.info(f"Created portal session {portal_session.id} for user {user.id}")
            return portal_session

        except Exception as e:
            logger.error(f"Error creating portal session for user {user.id}: {str(e)}")
            raise
    @staticmethod
    def handle_checkout_completed(session: dict[str, Any]) -> None:
        """
        Handle successful checkout session completion.
        """
        try:
            user_id = session['metadata']['user_id']
            user = User.objects.get(id=user_id)

            # Sync the subscription from Stripe using djstripe
            subscription_id = session['subscription']
            djstripe_subscription = Subscription.sync_from_stripe_data(
                stripe.Subscription.retrieve(subscription_id)
            )

            logger.info(f"Synced subscription {djstripe_subscription.id} for user {user_id} after successful checkout")

        except User.DoesNotExist as e:
            logger.error(f"User not found during checkout completion: {str(e)}")
        except stripe.error.StripeError as e:
            logger.error(f"Error retrieving Stripe subscription: {str(e)}")
        except Exception as e:
            logger.error(f"Error handling checkout completion: {str(e)}")

    @staticmethod
    def handle_subscription_updated(subscription_data: dict[str, Any]) -> None:
        """
        Handle subscription updates from Stripe webhooks.
        """
        try:
            # Sync the subscription using djstripe
            djstripe_subscription = Subscription.sync_from_stripe_data(subscription_data)
            logger.info(f"Updated subscription {djstripe_subscription.id} for customer {subscription_data['customer']}")

        except Exception as e:
            logger.error(f"Error handling subscription update: {str(e)}")
            raise

    @staticmethod
    def handle_subscription_deleted(subscription_data: dict[str, Any]) -> None:
        """
        Handle subscription deletion from Stripe webhooks.
        """
        try:
            # Sync the subscription using djstripe (this will mark it as cancelled)
            djstripe_subscription = Subscription.sync_from_stripe_data(subscription_data)
            logger.info(f"Handled subscription deletion for {djstripe_subscription.id}")

        except Exception as e:
            logger.error(f"Error handling subscription deletion: {str(e)}")
            raise

    @staticmethod
    def sync_subscription_from_stripe(user: User) -> Optional[Subscription]:
        """
        Sync user subscription data from Stripe.
        """
        try:
            if not user.stripe_customer:
                logger.warning(f"User {user.id} has no associated Stripe customer")
                return None

            # Get the most recent active subscription for the customer
            subscription = Subscription.objects.filter(
                customer=user.stripe_customer,
                status__in=['active', 'trialing', 'past_due']
            ).order_by('-created').first()

            if subscription:
                # Sync the latest data from Stripe
                updated_subscription = subscription.sync_from_stripe_data()
                logger.info(f"Synced subscription {updated_subscription.id} for user {user.id}")
                return updated_subscription
            else:
                logger.info(f"No active subscriptions found for user {user.id}")
                return None

        except Exception as e:
            logger.error(f"Error syncing subscription for user {user.id}: {str(e)}")
            return None

    @staticmethod
    def get_user_active_subscription(user: User) -> Optional[Subscription]:
        """
        Get the user's active subscription if any.
        """
        try:
            if not user.stripe_customer:
                return None

            return Subscription.objects.filter(
                customer=user.stripe_customer,
                status__in=['active', 'trialing']
            ).order_by('-created').first()

        except Exception as e:
            logger.error(f"Error getting active subscription for user {user.id}: {str(e)}")
            return None

    @staticmethod
    def get_user_subscription_status(user: User) -> str:
        """
        Get the user's subscription status.
        Returns 'active', 'trialing', 'past_due', 'cancelled', or 'none'.
        """
        try:
            subscription = StripeService.get_user_active_subscription(user)
            if subscription:
                return subscription.status

            # Check if there are any cancelled subscriptions
            if user.stripe_customer and Subscription.objects.filter(
                customer=user.stripe_customer,
                status='canceled'
            ).exists():
                return 'cancelled'

            return 'none'

        except Exception as e:
            logger.error(f"Error getting subscription status for user {user.id}: {str(e)}")
            return 'none'
