import os
from datetime import date, timedelta, datetime
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction

from brokerages.models import Office, Broker
from listings.models.listing import MLSStatusChoices, Listing
from listings.models.showing import Showing, ShowingStatusChoices, ShowingTypeChoices
from posts.models import Post
from properties.models import Property, PropertyTypeChoices, PropertySubTypeChoices, ParkingType, \
    HOAFeeFrequencyChoices, ResidentialDetails, LandDetails, CommercialDetails, MultiFamilyDetails
from users.models import Role, Permission
from users.types import UserPermissions

User = get_user_model()


class Command(BaseCommand):
    help = 'Create seed data for development'

    def add_arguments(self, parser):
        parser.add_argument(
            '--admin-email',
            type=str,
            default='admin@example.com',
            help='Email for the admin user'
        )
        parser.add_argument(
            '--admin-password',
            type=str,
            default='admin123',
            help='Password for the admin user'
        )
        parser.add_argument(
            '--skip-posts',
            action='store_true',
            help='Skip loading post fixtures'
        )
        parser.add_argument(
            '--skip-brokerages',
            action='store_true',
            help='Skip creating brokerage data'
        )
        parser.add_argument(
            '--skip-properties',
            action='store_true',
            help='Skip creating property data'
        )
        parser.add_argument(
            '--skip-showings',
            action='store_true',
            help='Skip creating showing data'
        )

    def handle(self, *args, **options):
        with transaction.atomic():
            self.create_roles()
            self.create_permissions()
            self.create_users(options)

            if not options['skip_posts']:
                self.create_posts()

            if not options['skip_brokerages']:
                self.create_offices()
                self.create_brokers()

            if not options['skip_properties']:
                self.create_properties()

            if not options['skip_showings']:
                self.create_showings()

    def create_roles(self):
        """Create roles for the system"""

        roles = ['Admin', 'Agent', 'Broker', 'Buyer']

        for role_name in roles:
            role, created = Role.objects.get_or_create(name=role_name)
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created role: {role_name}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Role already exists: {role_name}')
                )

    def create_permissions(self):
        created_count = 0

        _, created = Permission.objects.get_or_create(
            name='Agent Permissions',
            defaults=dict(
                description="",
                permissions=[
                    UserPermissions.CAN_CREATE_PROPERTIES,
                    UserPermissions.CAN_EDIT_PROPERTIES,
                    UserPermissions.CAN_DELETE_PROPERTIES,
                    UserPermissions.CAN_CREATE_OFFICES,
                    UserPermissions.CAN_VIEW_OFFICES,
                    UserPermissions.CAN_EDIT_OWN_OFFICES,
                    UserPermissions.CAN_DELETE_OWN_OFFICES,
                ]
            )
        )

        created_count += created

        _, created = Permission.objects.get_or_create(
            name='Broker Permissions',
            description="",
            permissions=[
                UserPermissions.CAN_CREATE_PROPERTIES,
                UserPermissions.CAN_EDIT_PROPERTIES,
                UserPermissions.CAN_DELETE_PROPERTIES,
                UserPermissions.CAN_CREATE_OFFICES,
                UserPermissions.CAN_VIEW_OFFICES,
                UserPermissions.CAN_EDIT_OWN_OFFICES,
                UserPermissions.CAN_DELETE_OWN_OFFICES,
                UserPermissions.CAN_MANAGE_AGENTS,
                UserPermissions.CAN_VIEW_BROKERS
            ]
        )
        created_count += created

        if created_count:
            self.stdout.write(
                self.style.SUCCESS(f'Successfully created {created_count} permissions')
            )
        else:
            self.stdout.write(
                self.style.WARNING(f'{Permission.objects.count()} Permissions already exist. Skipping permission creation.')
            )

    def create_users(self, options):
        """Create admin and test users"""

        # Use environment variables for admin credentials
        admin_username = os.environ['ADMIN_USER']
        admin_email = os.environ['ADMIN_EMAIL']
        admin_password = os.environ['ADMIN_PASS']

        # Get roles
        admin_role = Role.objects.get(name='Admin')
        agent_role = Role.objects.get(name='Agent')
        buyer_role = Role.objects.get(name='Buyer')

        # Get permissions
        agent_permission = Permission.objects.get(name='Agent Permissions')

        # Create superuser if it doesn't exist (check both email and username)
        if not User.objects.filter(email=admin_email).exists() and not User.objects.filter(
                username=admin_username).exists():
            admin_user = User.objects.create_superuser(
                username=admin_username,
                email=admin_email,
                password=admin_password,
                role=admin_role,
            )
            self.stdout.write(
                self.style.SUCCESS(f'Successfully created admin user: {admin_email}')
            )
        else:
            self.stdout.write(
                self.style.WARNING(f'Admin user already exists (email: {admin_email} or username: {admin_username})')
            )

        # Create regular test user if it doesn't exist
        test_email = 'user@example.com'
        if not User.objects.filter(email=test_email).exists():
            test_user = User.objects.create_user(
                username='testuser',
                email=test_email,
                password='testpass123',
                role=agent_role,
                permission=agent_permission
            )
            self.stdout.write(
                self.style.SUCCESS(f'Successfully created test user: {test_email}')
            )
        else:
            self.stdout.write(
                self.style.WARNING(f'Test user already exists: {test_email}')
            )

    def create_posts(self):
        """Create sample posts"""
        try:
            if Post.objects.count() == 0:
                # Get the admin user for posts
                admin_email = os.environ['ADMIN_EMAIL']
                admin_user = User.objects.get(email=admin_email)

                # Sample post data
                post_titles = [
                    "Getting Started with Django REST Framework",
                    "Understanding React Hooks",
                    "PostgreSQL Performance Optimization",
                    "Docker Best Practices for Development",
                    "Building Scalable APIs with FastAPI",
                    "Modern JavaScript ES6+ Features",
                    "CSS Grid vs Flexbox: When to Use What",
                    "Python Type Hints and MyPy",
                    "Git Workflow Best Practices",
                    "Testing Strategies for Web Applications",
                    "Advanced Django Patterns",
                    "React State Management",
                    "Database Indexing Strategies",
                    "Kubernetes for Beginners",
                    "API Security Best Practices",
                    "TypeScript for Python Developers",
                    "Responsive Web Design Principles",
                    "Async Programming in Python",
                    "CI/CD Pipeline Setup",
                    "Web Performance Optimization",
                    "Microservices Architecture",
                    "GraphQL vs REST APIs",
                    "Redis Caching Strategies",
                    "AWS Lambda Functions",
                    "OAuth2 Implementation",
                    "Vue.js Component Design",
                    "SASS and CSS Preprocessing",
                    "Machine Learning with Python",
                    "DevOps Culture and Practices",
                    "Mobile-First Development",
                    "Blockchain Development Basics",
                    "Progressive Web Apps",
                    "Elasticsearch and Search",
                    "Terraform Infrastructure",
                    "JWT Authentication Deep Dive",
                    "Angular vs React Comparison",
                    "CSS Animation Techniques",
                    "Data Science with Pandas",
                    "Monitoring and Logging",
                    "Accessibility in Web Design",
                    "Cloud Computing Fundamentals",
                    "WebSocket Real-time Communication",
                    "NoSQL Database Design",
                    "Container Orchestration",
                    "API Rate Limiting",
                    "Svelte Framework Introduction",
                    "CSS Grid Advanced Layouts",
                    "AI and Machine Learning Ethics",
                    "Serverless Architecture Patterns",
                    "Web Security Best Practices"
                ]

                content_templates = [
                    "This is a comprehensive guide about {}. We'll explore the fundamentals and advanced concepts that every developer should know.",
                    "In this detailed tutorial, we dive deep into {}. Learn practical tips and real-world examples that you can apply immediately.",
                    "Understanding {} is crucial for modern web development. This post covers everything from basics to advanced techniques.",
                    "A complete walkthrough of {}. We'll cover common pitfalls and how to avoid them in your projects.",
                    "Master {} with this step-by-step guide. Includes code examples and best practices from industry experts."
                ]

                # Create 100 posts
                posts_to_create = []
                for i in range(1, 101):
                    title_base = post_titles[(i - 1) % len(post_titles)]
                    content_template = content_templates[(i - 1) % len(content_templates)]

                    # Modify title to make it unique
                    if i > len(post_titles):
                        cycle = (i - 1) // len(post_titles) + 1
                        title = f"{title_base} - Part {cycle}"
                    else:
                        title = title_base

                    content = content_template.format(title_base.lower())

                    posts_to_create.append(Post(
                        title=title,
                        content=content,
                        user=admin_user
                    ))

                # Bulk create all posts - Django will automatically set created_at/updated_at
                Post.objects.bulk_create(posts_to_create)

                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created {len(posts_to_create)} sample posts')
                )
            else:
                self.stdout.write(
                    self.style.WARNING('Posts already exist, skipping post creation')
                )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error creating posts: {e}')
            )

    def create_offices(self):
        """Create sample offices"""
        try:
            if Office.objects.count() == 0:
                offices_data = [
                    {
                        'office_mls_id': 'KW001',
                        'office_name': 'Keller Williams Downtown',
                        'office_status': 'Active',
                        'office_phone': '555-101-2000',
                        'office_email': 'downtown@kw.com',
                        'office_address1': '123 Main Street',
                        'office_city': 'San Francisco',
                        'office_state_or_province': 'CA',
                        'office_postal_code': '94102',
                        'office_country': 'US',
                        'office_type': 'Main Office',
                        'franchise_name': 'Keller Williams',
                        'office_website': 'https://kw-downtown.com',
                        'license_number': 'CAL-BRE-01234567',
                        'license_state': 'CA'
                    },
                    {
                        'office_mls_id': 'RE001',
                        'office_name': 'RE/MAX Prime Properties',
                        'office_status': 'Active',
                        'office_phone': '555-201-3000',
                        'office_email': 'prime@remax.com',
                        'office_address1': '456 Oak Avenue',
                        'office_city': 'Los Angeles',
                        'office_state_or_province': 'CA',
                        'office_postal_code': '90210',
                        'office_country': 'US',
                        'office_type': 'Branch Office',
                        'franchise_name': 'RE/MAX',
                        'office_website': 'https://remax-prime.com',
                        'license_number': 'CAL-BRE-02345678',
                        'license_state': 'CA'
                    },
                    {
                        'office_mls_id': 'CB001',
                        'office_name': 'Coldwell Banker Elite',
                        'office_status': 'Active',
                        'office_phone': '555-301-4000',
                        'office_email': 'elite@coldwellbanker.com',
                        'office_address1': '789 Pine Street',
                        'office_city': 'San Diego',
                        'office_state_or_province': 'CA',
                        'office_postal_code': '92101',
                        'office_country': 'US',
                        'office_type': 'Main Office',
                        'franchise_name': 'Coldwell Banker',
                        'office_website': 'https://cb-elite.com',
                        'license_number': 'CAL-BRE-03456789',
                        'license_state': 'CA'
                    },
                    {
                        'office_mls_id': 'EXP001',
                        'office_name': 'eXp Realty Virtual Office',
                        'office_status': 'Active',
                        'office_phone': '555-401-5000',
                        'office_email': 'virtual@exprealty.com',
                        'office_address1': '321 Digital Blvd',
                        'office_city': 'Sacramento',
                        'office_state_or_province': 'CA',
                        'office_postal_code': '95814',
                        'office_country': 'US',
                        'office_type': 'Main Office',
                        'franchise_name': 'eXp Realty',
                        'office_website': 'https://exp-virtual.com',
                        'license_number': 'CAL-BRE-04567890',
                        'license_state': 'CA'
                    },
                    {
                        'office_mls_id': 'IND001',
                        'office_name': 'Bay Area Independent Realty',
                        'office_status': 'Active',
                        'office_phone': '555-501-6000',
                        'office_email': 'info@bayareaindependent.com',
                        'office_address1': '654 Elm Street',
                        'office_city': 'Oakland',
                        'office_state_or_province': 'CA',
                        'office_postal_code': '94612',
                        'office_country': 'US',
                        'office_type': 'Independent',
                        'office_website': 'https://bayareaindependent.com',
                        'license_number': 'CAL-BRE-05678901',
                        'license_state': 'CA'
                    }
                ]

                offices_to_create = []
                for office_data in offices_data:
                    offices_to_create.append(Office(**office_data))

                Office.objects.bulk_create(offices_to_create)

                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created {len(offices_to_create)} sample offices')
                )
            else:
                self.stdout.write(
                    self.style.WARNING('Offices already exist, skipping office creation')
                )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error creating offices: {e}')
            )

    def create_brokers(self):
        """Create sample brokers with their associated users"""
        try:
            if Broker.objects.count() == 0:
                # Get broker role
                broker_role = Role.objects.get(name='Broker')

                # Get Broker Permission
                broker_permission = Permission.objects.get('Broker Permissions')

                # Get offices to assign to brokers
                offices = list(Office.objects.all()[:5])

                # Combined broker and user data
                brokers_data = [
                    {
                        'username': 'john_broker',
                        'email': 'john.broker@kw.com',
                        'password': 'broker123',
                        'first_name': 'John',
                        'last_name': 'Smith',
                        'member_mls_id': 'BRK001',
                        'member_status': 'Active',
                        'member_phone': '555-101-2001',
                        'member_license_number': 'CAL-LIC-001',
                        'member_license_state': 'CA',
                        'broker_license_number': 'CAL-BRK-001',
                        'years_experience': 15,
                        'specialties': 'Luxury homes, Commercial real estate, Investment properties',
                        'bio': 'John Smith is a seasoned real estate broker with over 15 years of experience in the California market.'
                    },
                    {
                        'username': 'sarah_broker',
                        'email': 'sarah.broker@remax.com',
                        'password': 'broker123',
                        'first_name': 'Sarah',
                        'last_name': 'Johnson',
                        'member_mls_id': 'BRK002',
                        'member_status': 'Active',
                        'member_phone': '555-201-3001',
                        'member_license_number': 'CAL-LIC-002',
                        'member_license_state': 'CA',
                        'broker_license_number': 'CAL-BRK-002',
                        'years_experience': 12,
                        'specialties': 'First-time buyers, Residential sales, Market analysis',
                        'bio': 'Sarah Johnson specializes in helping first-time homebuyers navigate the California real estate market.'
                    },
                    {
                        'username': 'mike_broker',
                        'email': 'mike.broker@cb.com',
                        'password': 'broker123',
                        'first_name': 'Michael',
                        'last_name': 'Davis',
                        'member_mls_id': 'BRK003',
                        'member_status': 'Active',
                        'member_phone': '555-301-4001',
                        'member_license_number': 'CAL-LIC-003',
                        'member_license_state': 'CA',
                        'broker_license_number': 'CAL-BRK-003',
                        'years_experience': 20,
                        'specialties': 'Luxury estates, Waterfront properties, Historic homes',
                        'bio': 'Michael Davis is a luxury real estate specialist with two decades of experience in premium properties.'
                    },
                    {
                        'username': 'tom_broker',
                        'email': 'tom.broker@exp.com',
                        'password': 'broker123',
                        'first_name': 'Tom',
                        'last_name': 'Wilson',
                        'member_mls_id': 'BRK004',
                        'member_status': 'Active',
                        'member_phone': '555-401-5001',
                        'member_license_number': 'CAL-LIC-004',
                        'member_license_state': 'CA',
                        'broker_license_number': 'CAL-BRK-004',
                        'years_experience': 8,
                        'specialties': 'Virtual tours, Digital marketing, Tech-savvy transactions',
                        'bio': 'Tom Wilson is a technology-focused broker specializing in innovative real estate solutions.'
                    },
                    {
                        'username': 'david_broker',
                        'email': 'david.broker@independent.com',
                        'password': 'broker123',
                        'first_name': 'David',
                        'last_name': 'Brown',
                        'member_mls_id': 'BRK005',
                        'member_status': 'Active',
                        'member_phone': '555-501-6001',
                        'member_license_number': 'CAL-LIC-005',
                        'member_license_state': 'CA',
                        'broker_license_number': 'CAL-BRK-005',
                        'years_experience': 18,
                        'specialties': 'Investment properties, Property management, Portfolio development',
                        'bio': 'David Brown is an independent broker focusing on real estate investments and portfolio management.'
                    }
                ]

                # Create users and brokers together
                created_count = 0
                for i, broker_data in enumerate(brokers_data):
                    # Skip if we don't have enough offices
                    if i >= len(offices):
                        break

                    # Check if user already exists
                    if not User.objects.filter(email=broker_data['email']).exists():
                        # Create user
                        user = User.objects.create_user(
                            username=broker_data['username'],
                            email=broker_data['email'],
                            password=broker_data['password'],
                            first_name=broker_data['first_name'],
                            last_name=broker_data['last_name']
                        )
                        # Assign broker role
                        user.role = broker_role
                        user.permission = broker_permission
                        user.save()

                        # Create broker profile with one-to-one relationship
                        broker = Broker.objects.create(
                            user=user,
                            office=offices[i],
                            member_mls_id=broker_data['member_mls_id'],
                            member_status=broker_data['member_status'],
                            member_first_name=broker_data['first_name'],
                            member_last_name=broker_data['last_name'],
                            member_email=broker_data['email'],
                            member_phone=broker_data['member_phone'],
                            member_license_number=broker_data['member_license_number'],
                            member_license_state=broker_data['member_license_state'],
                            broker_license_number=broker_data['broker_license_number'],
                            years_experience=broker_data['years_experience'],
                            specialties=broker_data['specialties'],
                            bio=broker_data['bio']
                        )
                        created_count += 1

                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created {created_count} brokers with their associated users')
                )
            else:
                self.stdout.write(
                    self.style.WARNING('Brokers already exist, skipping broker creation')
                )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error creating brokers: {e}')
            )

    def create_properties(self):
        """Create sample properties"""
        try:
            if not (Property.objects.exists() and Listing.objects.exists()):
                # Get existing brokers and offices for assignment
                brokers = list(Broker.objects.all())
                offices = list(Office.objects.all())

                # Expanded property data with all new fields
                properties_data = [
                    # Luxury Single Family Homes
                    {
                        'listing_id': 'MLS001234',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '123 Vineyard Road, Napa, CA 94558',
                        'street_number': '123',
                        'street_name': 'Vineyard',
                        'street_suffix': 'Road',
                        'city': 'Napa',
                        'state_or_province': 'CA',
                        'postal_code': '94558',
                        'county_or_parish': 'Napa County',
                        'country': 'US',
                        'latitude': 38.2975,
                        'longitude': -122.2869,
                        'bedrooms_total': 4,
                        'bathrooms_total': Decimal('3.5'),
                        'bathrooms_full': 3,
                        'bathrooms_half': 1,
                        'living_area': 3500,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('1.2'),
                        'lot_size_units': 'Acres',
                        'year_built': 2015,
                        'stories': 2,
                        'list_price': Decimal('2500000.00'),
                        'original_list_price': Decimal('2500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 15,
                        'list_date': date.today() - timedelta(days=15),
                        'public_remarks': 'Stunning luxury villa in the heart of Napa Valley. Features include wine cellar, home theater, infinity pool, and panoramic vineyard views.',
                        'private_remarks': 'Owner motivated to sell before year end. Price negotiable for cash offers.',
                        'virtual_tour_uri': 'https://example.com/tour1',
                        'property_website_uri': 'https://example.com/property1',
                        'hoa_fee': Decimal('0.00'),
                        'parking_spaces': 3,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'pool_features': True,
                        'fitness_center': False,
                        'balcony_patio': True,
                        'storage_unit': True,
                        'gated_community': True,
                        'security_features': True,
                        'covered_parking': True,
                        'ev_charging': True,
                        'pet_friendly': True,
                    },
                    # Modern High-Rise Condo
                    {
                        'listing_id': 'MLS005678',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.CONDOMINIUM,
                        'unparsed_address': '456 Market Street #2501, San Francisco, CA 94103',
                        'street_number': '456',
                        'street_name': 'Market',
                        'street_suffix': 'Street',
                        'unit_number': '#2501',
                        'city': 'San Francisco',
                        'state_or_province': 'CA',
                        'postal_code': '94103',
                        'county_or_parish': 'San Francisco County',
                        'country': 'US',
                        'latitude': 37.7749,
                        'longitude': -122.4194,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1200,
                        'living_area_units': 'SqFt',
                        'year_built': 2020,
                        'stories': 1,
                        'list_price': Decimal('1500000.00'),
                        'original_list_price': Decimal('1550000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 8,
                        'list_date': date.today() - timedelta(days=8),
                        'public_remarks': 'Modern high-rise condo with breathtaking city views. Smart home technology throughout, rooftop deck access, and premium building amenities.',
                        'virtual_tour_uri': 'https://example.com/tour2',
                        'property_website_uri': 'https://example.com/property2',
                        'hoa_fee': Decimal('850.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 1,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'C-3 Downtown Commercial',
                        'pool_features': True,
                        'fitness_center': True,
                        'elevator_yn': True,
                        'business_center': True,
                        'concierge': True,
                        'doorman': True,
                        'rooftop_deck': True,
                        'party_room': True,
                        'guest_parking': True,
                        'bike_storage': True,
                        'package_room': True,
                        'balcony_patio': True,
                        'storage_unit': True,
                        'on_site_management': True,
                        'package_receiving': True,
                        'ev_charging': True,
                    },
                    # Charming Single Family
                    {
                        'listing_id': 'MLS009012',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '789 Forest Lane, Mill Valley, CA 94941',
                        'street_number': '789',
                        'street_name': 'Forest',
                        'street_suffix': 'Lane',
                        'city': 'Mill Valley',
                        'state_or_province': 'CA',
                        'postal_code': '94941',
                        'county_or_parish': 'Marin County',
                        'country': 'US',
                        'latitude': 37.9061,
                        'longitude': -122.5450,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1800,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.75'),
                        'lot_size_units': 'Acres',
                        'year_built': 1985,
                        'stories': 1,
                        'list_price': Decimal('1250000.00'),
                        'original_list_price': Decimal('1250000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 22,
                        'list_date': date.today() - timedelta(days=22),
                        'public_remarks': 'Charming single-family home nestled among redwoods. Recently updated kitchen, hardwood floors throughout, and private deck overlooking nature.',
                        'virtual_tour_uri': 'https://example.com/tour3',
                        'property_website_uri': 'https://example.com/property3',
                        'parking_spaces': 2,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'R-1 Single Family',
                        'balcony_patio': True,
                        'storage_space': True,
                        'pet_friendly': True,
                    },
                    # Beverly Hills Estate
                    {
                        'listing_id': 'MLS003456',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '321 Sunset Boulevard, Los Angeles, CA 90210',
                        'street_number': '321',
                        'street_name': 'Sunset',
                        'street_suffix': 'Boulevard',
                        'city': 'Los Angeles',
                        'state_or_province': 'CA',
                        'postal_code': '90210',
                        'county_or_parish': 'Los Angeles County',
                        'country': 'US',
                        'latitude': 34.0522,
                        'longitude': -118.2437,
                        'bedrooms_total': 5,
                        'bathrooms_total': Decimal('4.5'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 1,
                        'living_area': 4200,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.8'),
                        'lot_size_units': 'Acres',
                        'year_built': 2010,
                        'stories': 2,
                        'list_price': Decimal('3200000.00'),
                        'original_list_price': Decimal('3200000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 5,
                        'list_date': date.today() - timedelta(days=5),
                        'public_remarks': 'Magnificent contemporary estate in prime Beverly Hills location. Resort-style backyard with pool, spa, and outdoor kitchen. Premium finishes throughout.',
                        'virtual_tour_uri': 'https://example.com/tour4',
                        'property_website_uri': 'https://example.com/property4',
                        'parking_spaces': 4,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-1 Single Family',
                        'pool_features': True,
                        'balcony_patio': True,
                        'gated_community': True,
                        'security_features': True,
                        'covered_parking': True,
                        'storage_space': True,
                        'ev_charging': True,
                    },
                    # Oceanview Townhouse
                    {
                        'listing_id': 'MLS007890',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.TOWNHOUSE,
                        'unparsed_address': '654 Ocean Avenue, San Diego, CA 92101',
                        'street_number': '654',
                        'street_name': 'Ocean',
                        'street_suffix': 'Avenue',
                        'city': 'San Diego',
                        'state_or_province': 'CA',
                        'postal_code': '92101',
                        'county_or_parish': 'San Diego County',
                        'country': 'US',
                        'latitude': 32.7157,
                        'longitude': -117.1611,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('2.5'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 1,
                        'living_area': 1650,
                        'living_area_units': 'SqFt',
                        'year_built': 2018,
                        'stories': 3,
                        'list_price': Decimal('950000.00'),
                        'original_list_price': Decimal('975000.00'),
                        'mls_status': MLSStatusChoices.PENDING,
                        'days_on_market': 12,
                        'list_date': date.today() - timedelta(days=12),
                        'contract_date': date.today() - timedelta(days=2),
                        'public_remarks': 'Beautiful oceanview townhouse just steps from the beach. Open floor plan, private patio, and garage parking. Perfect coastal living.',
                        'virtual_tour_uri': 'https://example.com/tour5',
                        'property_website_uri': 'https://example.com/property5',
                        'hoa_fee': Decimal('450.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 2,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'RM-2-5 Multi-Family Residential',
                        'balcony_patio': True,
                        'guest_parking': True,
                        'covered_parking': True,
                        'pet_friendly': True,
                    },
                    # Commercial Office Building
                    {
                        'listing_id': 'MLS011223',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.OFFICE,
                        'unparsed_address': '100 Tech Drive, Sacramento, CA 95814',
                        'street_number': '100',
                        'street_name': 'Tech',
                        'street_suffix': 'Drive',
                        'city': 'Sacramento',
                        'state_or_province': 'CA',
                        'postal_code': '95814',
                        'county_or_parish': 'Sacramento County',
                        'country': 'US',
                        'latitude': 38.5816,
                        'longitude': -121.4944,
                        'living_area': 15000,
                        'living_area_units': 'SqFt',
                        'year_built': 2005,
                        'stories': 3,
                        'list_price': Decimal('4500000.00'),
                        'original_list_price': Decimal('4500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 45,
                        'list_date': date.today() - timedelta(days=45),
                        'public_remarks': 'Prime commercial office building in growing tech corridor. Fully leased with excellent tenant mix. Great investment opportunity.',
                        'virtual_tour_uri': 'https://example.com/tour6',
                        'property_website_uri': 'https://example.com/property6',
                        'parking_spaces': 60,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'C-2 General Commercial',
                        'elevator_yn': True,
                        'business_center': True,
                        'covered_parking': True,
                        'ev_charging': True,
                    },
                    # Residential Land
                    {
                        'listing_id': 'MLS013579',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.RESIDENTIAL_LAND,
                        'unparsed_address': '200 Hillside Drive, Oakland, CA 94612',
                        'street_number': '200',
                        'street_name': 'Hillside',
                        'street_suffix': 'Drive',
                        'city': 'Oakland',
                        'state_or_province': 'CA',
                        'postal_code': '94612',
                        'county_or_parish': 'Alameda County',
                        'country': 'US',
                        'latitude': 37.8044,
                        'longitude': -122.2712,
                        'lot_size_area': Decimal('2.5'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('850000.00'),
                        'original_list_price': Decimal('850000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 30,
                        'list_date': date.today() - timedelta(days=30),
                        'public_remarks': 'Rare opportunity to build your dream home on this spectacular hillside lot with panoramic bay views. Utilities available.',
                        'virtual_tour_uri': 'https://example.com/tour7',
                        'property_website_uri': 'https://example.com/property7',
                        'zoning_designation': 'R-1 Single Family Residential',
                    },
                    # Luxury Duplex
                    {
                        'listing_id': 'MLS014680',
                        'property_type': PropertyTypeChoices.MULTI_FAMILY,
                        'property_sub_type': PropertySubTypeChoices.DUPLEX,
                        'unparsed_address': '1245 Park Avenue, Palo Alto, CA 94301',
                        'street_number': '1245',
                        'street_name': 'Park',
                        'street_suffix': 'Avenue',
                        'city': 'Palo Alto',
                        'state_or_province': 'CA',
                        'postal_code': '94301',
                        'county_or_parish': 'Santa Clara County',
                        'country': 'US',
                        'latitude': 37.4419,
                        'longitude': -122.1430,
                        'bedrooms_total': 6,
                        'bathrooms_total': Decimal('4.0'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 0,
                        'living_area': 3200,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.3'),
                        'lot_size_units': 'Acres',
                        'year_built': 1995,
                        'stories': 2,
                        'list_price': Decimal('2800000.00'),
                        'original_list_price': Decimal('2800000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 18,
                        'list_date': date.today() - timedelta(days=18),
                        'public_remarks': 'Exceptional duplex in prestigious Palo Alto location. Each unit features 3BR/2BA with private entrances and parking. Great investment property.',
                        'parking_spaces': 4,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-2 Two-Family Residential',
                        'balcony_patio': True,
                        'covered_parking': True,
                        'pet_friendly': True,
                    },
                    # Manufactured Home
                    {
                        'listing_id': 'MLS015791',
                        'property_type': PropertyTypeChoices.MANUFACTURED_HOME,
                        'property_sub_type': PropertySubTypeChoices.MANUFACTURED_HOME,
                        'unparsed_address': '567 Meadow Lane #45, Fresno, CA 93727',
                        'street_number': '567',
                        'street_name': 'Meadow',
                        'street_suffix': 'Lane',
                        'unit_number': '#45',
                        'city': 'Fresno',
                        'state_or_province': 'CA',
                        'postal_code': '93727',
                        'county_or_parish': 'Fresno County',
                        'country': 'US',
                        'latitude': 36.7378,
                        'longitude': -119.7871,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1100,
                        'living_area_units': 'SqFt',
                        'year_built': 2010,
                        'stories': 1,
                        'list_price': Decimal('185000.00'),
                        'original_list_price': Decimal('195000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 35,
                        'list_date': date.today() - timedelta(days=35),
                        'public_remarks': 'Well-maintained manufactured home in 55+ community. Updated kitchen and flooring, covered patio, and community amenities.',
                        'hoa_fee': Decimal('350.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 2,
                        'parking_type': ParkingType.COVERED,
                        'clubhouse': True,
                        'pool_features': True,
                        'covered_parking': True,
                        'balcony_patio': True,
                    },
                    # Warehouse/Industrial
                    {
                        'listing_id': 'MLS016802',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.WAREHOUSE,
                        'unparsed_address': '888 Industrial Way, Stockton, CA 95206',
                        'street_number': '888',
                        'street_name': 'Industrial',
                        'street_suffix': 'Way',
                        'city': 'Stockton',
                        'state_or_province': 'CA',
                        'postal_code': '95206',
                        'county_or_parish': 'San Joaquin County',
                        'country': 'US',
                        'latitude': 37.9577,
                        'longitude': -121.2908,
                        'living_area': 25000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('2.1'),
                        'lot_size_units': 'Acres',
                        'year_built': 1998,
                        'stories': 1,
                        'list_price': Decimal('1750000.00'),
                        'original_list_price': Decimal('1750000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 65,
                        'list_date': date.today() - timedelta(days=65),
                        'public_remarks': 'Large warehouse facility with excellent truck access. High ceilings, loading docks, and office space. Perfect for distribution or manufacturing.',
                        'parking_spaces': 25,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'M-1 Light Manufacturing',
                        'security_features': True,
                    },
                    # Farm/Ranch Property
                    {
                        'listing_id': 'MLS017913',
                        'property_type': PropertyTypeChoices.FARM_RANCH,
                        'property_sub_type': PropertySubTypeChoices.AGRICULTURAL,
                        'unparsed_address': '4500 Country Road 12, Modesto, CA 95358',
                        'street_number': '4500',
                        'street_name': 'Country Road',
                        'street_suffix': '12',
                        'city': 'Modesto',
                        'state_or_province': 'CA',
                        'postal_code': '95358',
                        'county_or_parish': 'Stanislaus County',
                        'country': 'US',
                        'latitude': 37.6391,
                        'longitude': -120.9969,
                        'bedrooms_total': 4,
                        'bathrooms_total': Decimal('3.0'),
                        'bathrooms_full': 3,
                        'bathrooms_half': 0,
                        'living_area': 2800,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('40.0'),
                        'lot_size_units': 'Acres',
                        'year_built': 1975,
                        'stories': 1,
                        'list_price': Decimal('1200000.00'),
                        'original_list_price': Decimal('1200000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 90,
                        'list_date': date.today() - timedelta(days=90),
                        'public_remarks': 'Working almond ranch with 40 acres of mature trees. Charming farmhouse, equipment barn, and irrigation system. Strong income potential.',
                        'parking_spaces': 6,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'A-2 General Agricultural',
                        'storage_space': True,
                    },
                    # Commercial Retail Space
                    {
                        'listing_id': 'MLS018024',
                        'property_type': PropertyTypeChoices.COMMERCIAL_LEASE,
                        'property_sub_type': PropertySubTypeChoices.RETAIL,
                        'unparsed_address': '350 Shopping Center Drive #120, Bakersfield, CA 93309',
                        'street_number': '350',
                        'street_name': 'Shopping Center',
                        'street_suffix': 'Drive',
                        'unit_number': '#120',
                        'city': 'Bakersfield',
                        'state_or_province': 'CA',
                        'postal_code': '93309',
                        'county_or_parish': 'Kern County',
                        'country': 'US',
                        'latitude': 35.3733,
                        'longitude': -119.0187,
                        'living_area': 2500,
                        'living_area_units': 'SqFt',
                        'year_built': 2005,
                        'stories': 1,
                        'list_price': Decimal('4500.00'),  # Monthly lease rate
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 25,
                        'list_date': date.today() - timedelta(days=25),
                        'public_remarks': 'Prime retail space in busy shopping center. High visibility location with excellent foot traffic. Perfect for restaurant or retail use.',
                        'parking_spaces': 15,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'C-3 Regional Commercial',
                    },
                    # Luxury Fourplex
                    {
                        'listing_id': 'MLS019135',
                        'property_type': PropertyTypeChoices.MULTI_FAMILY,
                        'property_sub_type': PropertySubTypeChoices.FOURPLEX,
                        'unparsed_address': '777 Investment Boulevard, Santa Barbara, CA 93101',
                        'street_number': '777',
                        'street_name': 'Investment',
                        'street_suffix': 'Boulevard',
                        'city': 'Santa Barbara',
                        'state_or_province': 'CA',
                        'postal_code': '93101',
                        'county_or_parish': 'Santa Barbara County',
                        'country': 'US',
                        'latitude': 34.4208,
                        'longitude': -119.6982,
                        'bedrooms_total': 8,
                        'bathrooms_total': Decimal('6.0'),
                        'bathrooms_full': 6,
                        'bathrooms_half': 0,
                        'living_area': 4000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.4'),
                        'lot_size_units': 'Acres',
                        'year_built': 1988,
                        'stories': 2,
                        'list_price': Decimal('2200000.00'),
                        'original_list_price': Decimal('2200000.00'),
                        'mls_status': MLSStatusChoices.CONTINGENT,
                        'days_on_market': 42,
                        'list_date': date.today() - timedelta(days=42),
                        'contract_date': date.today() - timedelta(days=5),
                        'public_remarks': 'Exceptional fourplex investment property near beach. Four 2BR/1.5BA units with private patios and parking. Fully occupied with long-term tenants.',
                        'parking_spaces': 8,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'R-4 Multi-Family Residential',
                        'balcony_patio': True,
                        'guest_parking': True,
                        'pet_friendly': True,
                    },
                    # Mixed-Use Development
                    {
                        'listing_id': 'MLS020246',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.MIXED_USE,
                        'unparsed_address': '1010 Main Street, Ventura, CA 93001',
                        'street_number': '1010',
                        'street_name': 'Main',
                        'street_suffix': 'Street',
                        'city': 'Ventura',
                        'state_or_province': 'CA',
                        'postal_code': '93001',
                        'county_or_parish': 'Ventura County',
                        'country': 'US',
                        'latitude': 34.2746,
                        'longitude': -119.2290,
                        'bedrooms_total': 6,
                        'bathrooms_total': Decimal('4.0'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 0,
                        'living_area': 8500,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.25'),
                        'lot_size_units': 'Acres',
                        'year_built': 2000,
                        'stories': 3,
                        'list_price': Decimal('1950000.00'),
                        'original_list_price': Decimal('1950000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 28,
                        'list_date': date.today() - timedelta(days=28),
                        'public_remarks': 'Unique mixed-use building with ground floor retail and upper floor residential units. Prime downtown location with strong rental history.',
                        'parking_spaces': 12,
                        'parking_type': ParkingType.COVERED,
                        'zoning_designation': 'C-4 Downtown Mixed Use',
                        'elevator_yn': True,
                        'covered_parking': True,
                        'on_site_management': True,
                    },
                    # Cooperative Unit
                    {
                        'listing_id': 'MLS021357',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.COOPERATIVE_UNIT,
                        'unparsed_address': '555 Co-op Drive #8B, Berkeley, CA 94704',
                        'street_number': '555',
                        'street_name': 'Co-op',
                        'street_suffix': 'Drive',
                        'unit_number': '#8B',
                        'city': 'Berkeley',
                        'state_or_province': 'CA',
                        'postal_code': '94704',
                        'county_or_parish': 'Alameda County',
                        'country': 'US',
                        'latitude': 37.8715,
                        'longitude': -122.2730,
                        'bedrooms_total': 1,
                        'bathrooms_total': Decimal('1.0'),
                        'bathrooms_full': 1,
                        'bathrooms_half': 0,
                        'living_area': 650,
                        'living_area_units': 'SqFt',
                        'year_built': 1960,
                        'stories': 1,
                        'list_price': Decimal('395000.00'),
                        'original_list_price': Decimal('395000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 12,
                        'list_date': date.today() - timedelta(days=12),
                        'public_remarks': 'Charming cooperative unit in established building near UC Berkeley. Shared common areas and gardens. Active community.',
                        'hoa_fee': Decimal('550.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 1,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'R-3 Medium Density Residential',
                        'balcony_patio': True,
                        'bike_storage': True,
                        'pet_friendly': True,
                    },
                    # Commercial Land
                    {
                        'listing_id': 'MLS022468',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.COMMERCIAL_LAND,
                        'unparsed_address': '2200 Highway 101, Salinas, CA 93901',
                        'street_number': '2200',
                        'street_name': 'Highway',
                        'street_suffix': '101',
                        'city': 'Salinas',
                        'state_or_province': 'CA',
                        'postal_code': '93901',
                        'county_or_parish': 'Monterey County',
                        'country': 'US',
                        'latitude': 36.6777,
                        'longitude': -121.6555,
                        'lot_size_area': Decimal('5.2'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('1650000.00'),
                        'original_list_price': Decimal('1650000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 120,
                        'list_date': date.today() - timedelta(days=120),
                        'public_remarks': 'Prime commercial development land with highway frontage. High traffic count and excellent visibility. Zoned for multiple commercial uses.',
                        'zoning_designation': 'C-1 Neighborhood Commercial',
                    },
                    # Recreational Land
                    {
                        'listing_id': 'MLS023579',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.RECREATIONAL,
                        'unparsed_address': 'Mountain View Road, Big Sur, CA 93920',
                        'street_name': 'Mountain View',
                        'street_suffix': 'Road',
                        'city': 'Big Sur',
                        'state_or_province': 'CA',
                        'postal_code': '93920',
                        'county_or_parish': 'Monterey County',
                        'country': 'US',
                        'latitude': 36.2704,
                        'longitude': -121.8081,
                        'lot_size_area': Decimal('160.0'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('2500000.00'),
                        'original_list_price': Decimal('2500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 180,
                        'list_date': date.today() - timedelta(days=180),
                        'public_remarks': 'Spectacular 160-acre recreational property in Big Sur mountains. Pristine wilderness with creek, oak groves, and incredible views. Private retreat potential.',
                        'zoning_designation': 'TPZ Timber Production Zone',
                    },
                    # FSBO Property
                    {
                        'listing_id': 'FSBO001',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '999 Owner Street, Riverside, CA 92507',
                        'street_number': '999',
                        'street_name': 'Owner',
                        'street_suffix': 'Street',
                        'city': 'Riverside',
                        'state_or_province': 'CA',
                        'postal_code': '92507',
                        'county_or_parish': 'Riverside County',
                        'country': 'US',
                        'latitude': 33.9533,
                        'longitude': -117.3962,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1400,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.2'),
                        'lot_size_units': 'Acres',
                        'year_built': 1992,
                        'stories': 1,
                        'list_price': Decimal('485000.00'),
                        'original_list_price': Decimal('485000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 60,
                        'list_date': date.today() - timedelta(days=60),
                        'public_remarks': 'Move-in ready home with updated kitchen and bathrooms. Large backyard perfect for entertaining. Owner financing available.',
                        'is_fsbo': True,
                        'fsbo_owner_name': 'John Smith',
                        'fsbo_owner_phone': '(555) 123-4567',
                        'fsbo_owner_email': 'john.smith@email.com',
                        'parking_spaces': 2,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-1 Single Family',
                        'balcony_patio': True,
                        'covered_parking': True,
                        'pet_friendly': True,
                    },
                    # Triplex Investment Property
                    {
                        'listing_id': 'MLS024680',
                        'property_type': PropertyTypeChoices.MULTI_FAMILY,
                        'property_sub_type': PropertySubTypeChoices.TRIPLEX,
                        'unparsed_address': '444 Investment Way, Long Beach, CA 90802',
                        'street_number': '444',
                        'street_name': 'Investment',
                        'street_suffix': 'Way',
                        'city': 'Long Beach',
                        'state_or_province': 'CA',
                        'postal_code': '90802',
                        'county_or_parish': 'Los Angeles County',
                        'country': 'US',
                        'latitude': 33.7701,
                        'longitude': -118.1937,
                        'bedrooms_total': 9,
                        'bathrooms_total': Decimal('6.0'),
                        'bathrooms_full': 6,
                        'bathrooms_half': 0,
                        'living_area': 3600,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.35'),
                        'lot_size_units': 'Acres',
                        'year_built': 1978,
                        'stories': 2,
                        'list_price': Decimal('1450000.00'),
                        'original_list_price': Decimal('1450000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 33,
                        'list_date': date.today() - timedelta(days=33),
                        'public_remarks': 'Well-maintained triplex with three 3BR/2BA units. Excellent rental history and income potential. Close to beach and downtown.',
                        'parking_spaces': 6,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'R-3 Multi-Family Residential',
                        'covered_parking': True,
                        'pet_friendly': True,
                        'guest_parking': True,
                    },
                    # Historic Victorian Home
                    {
                        'listing_id': 'MLS025791',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '1875 Victorian Street, Eureka, CA 95501',
                        'street_number': '1875',
                        'street_name': 'Victorian',
                        'street_suffix': 'Street',
                        'city': 'Eureka',
                        'state_or_province': 'CA',
                        'postal_code': '95501',
                        'county_or_parish': 'Humboldt County',
                        'country': 'US',
                        'latitude': 40.8021,
                        'longitude': -124.1637,
                        'bedrooms_total': 5,
                        'bathrooms_total': Decimal('3.0'),
                        'bathrooms_full': 3,
                        'bathrooms_half': 0,
                        'living_area': 3200,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 1895,
                        'stories': 3,
                        'list_price': Decimal('750000.00'),
                        'original_list_price': Decimal('795000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 85,
                        'list_date': date.today() - timedelta(days=85),
                        'public_remarks': 'Stunning Victorian home with original architectural details. Wraparound porch, period fixtures, and modern updates throughout. Historic district.',
                        'parking_spaces': 3,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'balcony_patio': True,
                        'storage_space': True,
                        'pet_friendly': True,
                    },
                    # Luxury Penthouse Condo
                    {
                        'listing_id': 'MLS026802',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.CONDOMINIUM,
                        'unparsed_address': '888 Penthouse Drive #4001, Newport Beach, CA 92660',
                        'street_number': '888',
                        'street_name': 'Penthouse',
                        'street_suffix': 'Drive',
                        'unit_number': '#4001',
                        'city': 'Newport Beach',
                        'state_or_province': 'CA',
                        'postal_code': '92660',
                        'county_or_parish': 'Orange County',
                        'country': 'US',
                        'latitude': 33.6189,
                        'longitude': -117.9298,
                        'bedrooms_total': 4,
                        'bathrooms_total': Decimal('4.5'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 1,
                        'living_area': 4500,
                        'living_area_units': 'SqFt',
                        'year_built': 2019,
                        'stories': 2,
                        'list_price': Decimal('6500000.00'),
                        'original_list_price': Decimal('6500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 21,
                        'list_date': date.today() - timedelta(days=21),
                        'public_remarks': 'Ultra-luxury penthouse with 360-degree ocean and city views. Private elevator, wine cellar, home theater, and rooftop terrace with infinity spa.',
                        'hoa_fee': Decimal('2500.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 4,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'PC Planned Community',
                        'pool_features': True,
                        'fitness_center': True,
                        'elevator_yn': True,
                        'concierge': True,
                        'doorman': True,
                        'rooftop_deck': True,
                        'balcony_patio': True,
                        'storage_unit': True,
                        'security_features': True,
                        'covered_parking': True,
                        'ev_charging': True,
                        'on_site_management': True,
                    },
                    # Mobile Home Park
                    {
                        'listing_id': 'MLS027913',
                        'property_type': PropertyTypeChoices.MANUFACTURED_HOME,
                        'property_sub_type': PropertySubTypeChoices.MOBILE_HOME,
                        'unparsed_address': '123 Mobile Home Court #67, Hemet, CA 92543',
                        'street_number': '123',
                        'street_name': 'Mobile Home',
                        'street_suffix': 'Court',
                        'unit_number': '#67',
                        'city': 'Hemet',
                        'state_or_province': 'CA',
                        'postal_code': '92543',
                        'county_or_parish': 'Riverside County',
                        'country': 'US',
                        'latitude': 33.7475,
                        'longitude': -116.9720,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('1.5'),
                        'bathrooms_full': 1,
                        'bathrooms_half': 1,
                        'living_area': 900,
                        'living_area_units': 'SqFt',
                        'year_built': 1985,
                        'stories': 1,
                        'list_price': Decimal('89000.00'),
                        'original_list_price': Decimal('89000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 75,
                        'list_date': date.today() - timedelta(days=75),
                        'public_remarks': 'Affordable mobile home in well-maintained senior park. Recent updates include new flooring and appliances. Community amenities included.',
                        'hoa_fee': Decimal('425.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 1,
                        'parking_type': ParkingType.COVERED,
                        'clubhouse': True,
                        'pool_features': True,
                        'covered_parking': True,
                        'balcony_patio': True,
                        'pet_friendly': False,
                    },
                    # Industrial Manufacturing Facility
                    {
                        'listing_id': 'MLS028024',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.INDUSTRIAL,
                        'unparsed_address': '1500 Manufacturing Boulevard, Riverside, CA 92509',
                        'street_number': '1500',
                        'street_name': 'Manufacturing',
                        'street_suffix': 'Boulevard',
                        'city': 'Riverside',
                        'state_or_province': 'CA',
                        'postal_code': '92509',
                        'county_or_parish': 'Riverside County',
                        'country': 'US',
                        'latitude': 33.9533,
                        'longitude': -117.3962,
                        'living_area': 45000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('3.2'),
                        'lot_size_units': 'Acres',
                        'year_built': 1992,
                        'stories': 1,
                        'list_price': Decimal('3200000.00'),
                        'original_list_price': Decimal('3200000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 95,
                        'list_date': date.today() - timedelta(days=95),
                        'public_remarks': 'Modern manufacturing facility with heavy power, rail access, and multiple loading docks. Perfect for automotive or aerospace manufacturing.',
                        'parking_spaces': 75,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'M-2 Heavy Manufacturing',
                        'security_features': True,
                        'storage_space': True,
                    },
                    # Lakefront Cabin
                    {
                        'listing_id': 'MLS029135',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '789 Lakeshore Drive, Lake Arrowhead, CA 92352',
                        'street_number': '789',
                        'street_name': 'Lakeshore',
                        'street_suffix': 'Drive',
                        'city': 'Lake Arrowhead',
                        'state_or_province': 'CA',
                        'postal_code': '92352',
                        'county_or_parish': 'San Bernardino County',
                        'country': 'US',
                        'latitude': 34.2441,
                        'longitude': -117.1894,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('2.5'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 1,
                        'living_area': 1850,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.8'),
                        'lot_size_units': 'Acres',
                        'year_built': 1965,
                        'stories': 2,
                        'list_price': Decimal('925000.00'),
                        'original_list_price': Decimal('925000.00'),
                        'mls_status': MLSStatusChoices.SOLD,
                        'days_on_market': 14,
                        'list_date': date.today() - timedelta(days=21),
                        'contract_date': date.today() - timedelta(days=7),
                        'close_date': date.today() - timedelta(days=1),
                        'public_remarks': 'Charming lakefront cabin with private dock and beach access. Stone fireplace, vaulted ceilings, and panoramic lake views from every room.',
                        'parking_spaces': 2,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'balcony_patio': True,
                        'storage_space': True,
                        'pet_friendly': True,
                    },
                    # Special Purpose Church
                    {
                        'listing_id': 'MLS030246',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.SPECIAL_PURPOSE,
                        'unparsed_address': '456 Faith Avenue, Pasadena, CA 91101',
                        'street_number': '456',
                        'street_name': 'Faith',
                        'street_suffix': 'Avenue',
                        'city': 'Pasadena',
                        'state_or_province': 'CA',
                        'postal_code': '91101',
                        'county_or_parish': 'Los Angeles County',
                        'country': 'US',
                        'latitude': 34.1478,
                        'longitude': -118.1445,
                        'living_area': 12000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('1.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 1958,
                        'stories': 1,
                        'list_price': Decimal('2800000.00'),
                        'original_list_price': Decimal('2800000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 150,
                        'list_date': date.today() - timedelta(days=150),
                        'public_remarks': 'Historic church building with sanctuary, fellowship hall, and classrooms. Stained glass windows, pipe organ, and extensive parking.',
                        'parking_spaces': 100,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'PF Public Facilities',
                    },
                    # Undeveloped Land Parcel
                    {
                        'listing_id': 'MLS031357',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.UNDEVELOPED,
                        'unparsed_address': 'Vacant Desert Road, Twentynine Palms, CA 92277',
                        'street_name': 'Vacant Desert',
                        'street_suffix': 'Road',
                        'city': 'Twentynine Palms',
                        'state_or_province': 'CA',
                        'postal_code': '92277',
                        'county_or_parish': 'San Bernardino County',
                        'country': 'US',
                        'latitude': 34.1356,
                        'longitude': -116.0542,
                        'lot_size_area': Decimal('20.0'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('125000.00'),
                        'original_list_price': Decimal('135000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 200,
                        'list_date': date.today() - timedelta(days=200),
                        'public_remarks': 'Remote desert acreage perfect for off-grid living or investment. Mountain views and starry night skies. Cash only purchase.',
                        'zoning_designation': 'RL Rural Living',
                    },
                    # Fixer-Upper Opportunity
                    {
                        'listing_id': 'MLS032468',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '555 Handyman Street, Bakersfield, CA 93301',
                        'street_number': '555',
                        'street_name': 'Handyman',
                        'street_suffix': 'Street',
                        'city': 'Bakersfield',
                        'state_or_province': 'CA',
                        'postal_code': '93301',
                        'county_or_parish': 'Kern County',
                        'country': 'US',
                        'latitude': 35.3733,
                        'longitude': -119.0187,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('1.0'),
                        'bathrooms_full': 1,
                        'bathrooms_half': 0,
                        'living_area': 1200,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.25'),
                        'lot_size_units': 'Acres',
                        'year_built': 1955,
                        'stories': 1,
                        'list_price': Decimal('175000.00'),
                        'original_list_price': Decimal('185000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 110,
                        'list_date': date.today() - timedelta(days=110),
                        'public_remarks': 'Handyman special with great bones and huge potential. Large lot with room for expansion. Cash or renovation loan buyers only.',
                        'parking_spaces': 2,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'pet_friendly': True,
                    },
                    # Luxury Ski Cabin
                    {
                        'listing_id': 'MLS033579',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '222 Alpine Way, Mammoth Lakes, CA 93546',
                        'street_number': '222',
                        'street_name': 'Alpine',
                        'street_suffix': 'Way',
                        'city': 'Mammoth Lakes',
                        'state_or_province': 'CA',
                        'postal_code': '93546',
                        'county_or_parish': 'Mono County',
                        'country': 'US',
                        'latitude': 37.6485,
                        'longitude': -118.9721,
                        'bedrooms_total': 4,
                        'bathrooms_total': Decimal('3.5'),
                        'bathrooms_full': 3,
                        'bathrooms_half': 1,
                        'living_area': 2800,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.6'),
                        'lot_size_units': 'Acres',
                        'year_built': 2005,
                        'stories': 3,
                        'list_price': Decimal('1850000.00'),
                        'original_list_price': Decimal('1850000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 45,
                        'list_date': date.today() - timedelta(days=45),
                        'public_remarks': 'Stunning ski-in/ski-out mountain retreat with panoramic views. Hot tub, wine cellar, and luxury finishes throughout. Perfect vacation rental.',
                        'parking_spaces': 3,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-2 Multi-Family Residential',
                        'balcony_patio': True,
                        'storage_space': True,
                        'pet_friendly': True,
                        'ev_charging': True,
                    },
                    # Beach Rental Property
                    {
                        'listing_id': 'MLS034680',
                        'property_type': PropertyTypeChoices.RENTAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '888 Beachfront Drive, Capitola, CA 95010',
                        'street_number': '888',
                        'street_name': 'Beachfront',
                        'street_suffix': 'Drive',
                        'city': 'Capitola',
                        'state_or_province': 'CA',
                        'postal_code': '95010',
                        'county_or_parish': 'Santa Cruz County',
                        'country': 'US',
                        'latitude': 36.9741,
                        'longitude': -121.9535,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1100,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.1'),
                        'lot_size_units': 'Acres',
                        'year_built': 1975,
                        'stories': 1,
                        'list_price': Decimal('4500.00'),  # Monthly rent
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 7,
                        'list_date': date.today() - timedelta(days=7),
                        'public_remarks': 'Charming beachfront cottage available for monthly rental. Direct beach access, fully furnished, and stunning ocean views.',
                        'parking_spaces': 1,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'balcony_patio': True,
                        'pet_friendly': True,
                    },
                    # Adding more diverse properties
                    {
                        'listing_id': 'MLS035791',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '123 Sunset Boulevard, Malibu, CA 90265',
                        'street_number': '123',
                        'street_name': 'Sunset',
                        'street_suffix': 'Boulevard',
                        'city': 'Malibu',
                        'state_or_province': 'CA',
                        'postal_code': '90265',
                        'county_or_parish': 'Los Angeles County',
                        'country': 'US',
                        'latitude': 34.0259,
                        'longitude': -118.7798,
                        'bedrooms_total': 5,
                        'bathrooms_total': Decimal('4.5'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 1,
                        'living_area': 4500,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('1.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 2018,
                        'stories': 2,
                        'list_price': Decimal('7500000.00'),
                        'original_list_price': Decimal('7500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 10,
                        'list_date': date.today() - timedelta(days=10),
                        'public_remarks': 'Luxury beachfront property with panoramic ocean views, infinity pool, and private beach access.',
                        'parking_spaces': 3,
                        'parking_type': ParkingType.GARAGE,
                        'zoning_designation': 'R-1 Single Family Residential',
                        'pool_features': True,
                        'fitness_center': True,
                        'balcony_patio': True,
                        'storage_unit': True,
                        'security_features': True,
                        'ev_charging': True,
                    },
                    {
                        'listing_id': 'MLS036802',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.RETAIL,
                        'unparsed_address': '456 Market Street, San Francisco, CA 94103',
                        'street_number': '456',
                        'street_name': 'Market',
                        'street_suffix': 'Street',
                        'city': 'San Francisco',
                        'state_or_province': 'CA',
                        'postal_code': '94103',
                        'county_or_parish': 'San Francisco County',
                        'country': 'US',
                        'latitude': 37.7749,
                        'longitude': -122.4194,
                        'living_area': 12000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 2000,
                        'stories': 3,
                        'list_price': Decimal('4500000.00'),
                        'original_list_price': Decimal('4500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 30,
                        'list_date': date.today() - timedelta(days=30),
                        'public_remarks': 'Prime retail space in downtown San Francisco with high foot traffic and excellent visibility.',
                        'parking_spaces': 10,
                        'parking_type': ParkingType.OPEN,
                        'zoning_designation': 'C-3 Downtown Commercial',
                        'elevator_yn': True,
                        'business_center': True,
                        'security_features': True,
                    },
                    # Additional diverse properties
                    {
                        'listing_id': 'MLS037913',
                        'property_type': PropertyTypeChoices.MULTI_FAMILY,
                        'property_sub_type': PropertySubTypeChoices.TRIPLEX,
                        'unparsed_address': '789 NW Everett St, Portland, OR 97209',
                        'street_number': '789',
                        'street_name': 'NW Everett',
                        'street_suffix': 'St',
                        'city': 'Portland',
                        'state_or_province': 'OR',
                        'postal_code': '97209',
                        'county_or_parish': 'Multnomah County',
                        'country': 'US',
                        'latitude': 45.5231,
                        'longitude': -122.6777,
                        'bedrooms_total': 6,
                        'bathrooms_total': Decimal('4.0'),
                        'bathrooms_full': 4,
                        'bathrooms_half': 0,
                        'living_area': 3000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.2'),
                        'lot_size_units': 'Acres',
                        'year_built': 1990,
                        'stories': 2,
                        'list_price': Decimal('1200000.00'),
                        'original_list_price': Decimal('1200000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 15,
                        'list_date': date.today() - timedelta(days=15),
                        'public_remarks': 'Well-maintained triplex with high rental income potential in a vibrant neighborhood.',
                        'parking_spaces': 4,
                        'parking_type': ParkingType.OPEN,
                    },
                    {
                        'listing_id': 'MLS038024',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.OFFICE,
                        'unparsed_address': '1020 2nd Ave, Seattle, WA 98104',
                        'street_number': '1020',
                        'street_name': '2nd',
                        'street_suffix': 'Ave',
                        'city': 'Seattle',
                        'state_or_province': 'WA',
                        'postal_code': '98104',
                        'county_or_parish': 'King County',
                        'country': 'US',
                        'latitude': 47.6062,
                        'longitude': -122.3321,
                        'living_area': 25000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('0.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 1985,
                        'stories': 5,
                        'list_price': Decimal('120000.00'),
                        'mls_status': MLSStatusChoices.PENDING,
                        'days_on_market': 20,
                        'list_date': date.today() - timedelta(days=20),
                        'public_remarks': 'Prime downtown office space with modern amenities and public transportation access.',
                        'parking_spaces': 10,
                        'parking_type': ParkingType.GARAGE,
                        'elevator_yn': True,
                        'security_features': True,
                    },
                    {
                        'listing_id': 'MLS039135',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.UNDEVELOPED,
                        'unparsed_address': '1500 Ranch Rd 620 S, Austin, TX 78734',
                        'street_number': '1500',
                        'street_name': 'Ranch Rd 620 S',
                        'street_suffix': '',
                        'city': 'Austin',
                        'state_or_province': 'TX',
                        'postal_code': '78734',
                        'county_or_parish': 'Travis County',
                        'country': 'US',
                        'latitude': 30.2672,
                        'longitude': -97.7431,
                        'lot_size_area': Decimal('2.0'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('350000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 5,
                        'list_date': date.today() - timedelta(days=5),
                        'public_remarks': 'Scenic undeveloped land ideal for building custom homes or agricultural use.',
                    },
                    {
                        'listing_id': 'MLS040246',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.WAREHOUSE,
                        'unparsed_address': '500 Industrial Pkwy, Dallas, TX 75207',
                        'street_number': '500',
                        'street_name': 'Industrial',
                        'street_suffix': 'Pkwy',
                        'city': 'Dallas',
                        'state_or_province': 'TX',
                        'postal_code': '75207',
                        'county_or_parish': 'Dallas County',
                        'country': 'US',
                        'latitude': 32.7767,
                        'longitude': -96.7970,
                        'living_area': 50000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('3.0'),
                        'lot_size_units': 'Acres',
                        'year_built': 2005,
                        'stories': 1,
                        'list_price': Decimal('5000000.00'),
                        'original_list_price': Decimal('5000000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 25,
                        'list_date': date.today() - timedelta(days=25),
                        'public_remarks': 'High-clearance warehouse with loading docks and office space in a strategic industrial park.',
                        'parking_spaces': 20,
                        'parking_type': ParkingType.OPEN,
                        'security_features': True,
                    },
                    # Additional 10 properties
                    {
                        'listing_id': 'MLS041357',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.CONDOMINIUM,
                        'unparsed_address': '101 Beachfront Lane #12, Waikiki, HI 96815',
                        'street_number': '101',
                        'street_name': 'Beachfront Lane',
                        'unit_number': '#12',
                        'city': 'Honolulu',
                        'state_or_province': 'HI',
                        'postal_code': '96815',
                        'country': 'US',
                        'latitude': 21.283921,
                        'longitude': -157.831661,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 900,
                        'living_area_units': 'SqFt',
                        'year_built': 2000,
                        'stories': 1,
                        'list_price': Decimal('750000.00'),
                        'original_list_price': Decimal('800000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 5,
                        'list_date': date.today() - timedelta(days=5),
                        'public_remarks': 'Ocean-view condo steps from Waikiki Beach, resort amenities included.',
                        'parking_spaces': 1,
                        'parking_type': ParkingType.ASSIGNED,
                        'zoning_designation': 'C-3 High-Density Residential',
                        'pool_features': True,
                        'fitness_center': True,
                    },
                    {
                        'listing_id': 'MLS042468',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.SINGLE_FAMILY_RESIDENCE,
                        'unparsed_address': '202 Alpine Drive, Aspen, CO 81611',
                        'street_number': '202',
                        'street_name': 'Alpine',
                        'street_suffix': 'Drive',
                        'city': 'Aspen',
                        'state_or_province': 'CO',
                        'postal_code': '81611',
                        'country': 'US',
                        'latitude': 39.191096,
                        'longitude': -106.817535,
                        'bedrooms_total': 4,
                        'bathrooms_total': Decimal('3.5'),
                        'bathrooms_full': 3,
                        'bathrooms_half': 1,
                        'living_area': 2800,
                        'living_area_units': 'SqFt',
                        'year_built': 1998,
                        'stories': 2,
                        'list_price': Decimal('3500000.00'),
                        'mls_status': MLSStatusChoices.PENDING,
                        'days_on_market': 12,
                        'list_date': date.today() - timedelta(days=12),
                        'public_remarks': 'Chalet-style mountain home with ski-in access and panoramic views.',
                        'parking_spaces': 2,
                        'parking_type': ParkingType.GARAGE,
                    },
                    {
                        'listing_id': 'MLS043579',
                        'property_type': PropertyTypeChoices.COMMERCIAL_LEASE,
                        'property_sub_type': PropertySubTypeChoices.WAREHOUSE,
                        'unparsed_address': '303 Commerce Blvd, Houston, TX 77001',
                        'street_number': '303',
                        'street_name': 'Commerce Blvd',
                        'city': 'Houston',
                        'state_or_province': 'TX',
                        'postal_code': '77001',
                        'country': 'US',
                        'latitude': 29.760427,
                        'longitude': -95.369804,
                        'living_area': 40000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('2.5'),
                        'lot_size_units': 'Acres',
                        'year_built': 1980,
                        'stories': 1,
                        'list_price': Decimal('8500.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 20,
                        'list_date': date.today() - timedelta(days=20),
                        'public_remarks': 'Large warehouse with 5 loading docks, ideal for distribution.',
                        'parking_spaces': 30,
                        'parking_type': ParkingType.OPEN,
                        'security_features': True,
                    },
                    {
                        'listing_id': 'MLS044680',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.SPECIAL_PURPOSE,
                        'unparsed_address': '404 Hospitality Lane, Orlando, FL 32819',
                        'street_number': '404',
                        'street_name': 'Hospitality Lane',
                        'city': 'Orlando',
                        'state_or_province': 'FL',
                        'postal_code': '32819',
                        'country': 'US',
                        'latitude': 28.385233,
                        'longitude': -81.563874,
                        'living_area': 20000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('1.0'),
                        'lot_size_units': 'Acres',
                        'year_built': 2005,
                        'stories': 4,
                        'list_price': Decimal('15000000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 60,
                        'list_date': date.today() - timedelta(days=60),
                        'public_remarks': 'Boutique hotel near theme parks with banquet facilities.',
                        'parking_spaces': 120,
                        'parking_type': ParkingType.OPEN,
                    },
                    {
                        'listing_id': 'MLS045791',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.AGRICULTURAL,
                        'unparsed_address': '505 Vineyard Rd, Paso Robles, CA 93446',
                        'street_number': '505',
                        'street_name': 'Vineyard Rd',
                        'city': 'Paso Robles',
                        'state_or_province': 'CA',
                        'postal_code': '93446',
                        'country': 'US',
                        'latitude': 35.6266,
                        'longitude': -120.6911,
                        'lot_size_area': Decimal('15.0'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('1250000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 90,
                        'list_date': date.today() - timedelta(days=90),
                        'public_remarks': 'Productive vineyard land with irrigation and winery potential.',
                    },
                    {
                        'listing_id': 'MLS046802',
                        'property_type': PropertyTypeChoices.LAND,
                        'property_sub_type': PropertySubTypeChoices.UNDEVELOPED,
                        'unparsed_address': '606 Forest Trail, Asheville, NC 28804',
                        'street_number': '606',
                        'street_name': 'Forest Trail',
                        'city': 'Asheville',
                        'state_or_province': 'NC',
                        'postal_code': '28804',
                        'country': 'US',
                        'latitude': 35.595058,
                        'longitude': -82.551486,
                        'lot_size_area': Decimal('5.0'),
                        'lot_size_units': 'Acres',
                        'list_price': Decimal('350000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 45,
                        'list_date': date.today() - timedelta(days=45),
                        'public_remarks': 'Wooded land in desirable mountain community, ready to build.',
                    },
                    {
                        'listing_id': 'MLS047913',
                        'property_type': PropertyTypeChoices.RESIDENTIAL,
                        'property_sub_type': PropertySubTypeChoices.COOPERATIVE_UNIT,
                        'unparsed_address': '707 Elm St #3A, New York, NY 10001',
                        'street_number': '707',
                        'street_name': 'Elm St',
                        'unit_number': '#3A',
                        'city': 'New York',
                        'state_or_province': 'NY',
                        'postal_code': '10001',
                        'country': 'US',
                        'latitude': 40.712776,
                        'longitude': -74.005974,
                        'bedrooms_total': 2,
                        'bathrooms_total': Decimal('1.5'),
                        'bathrooms_full': 1,
                        'bathrooms_half': 1,
                        'living_area': 850,
                        'living_area_units': 'SqFt',
                        'year_built': 1965,
                        'stories': 1,
                        'list_price': Decimal('995000.00'),
                        'original_list_price': Decimal('995000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 30,
                        'list_date': date.today() - timedelta(days=30),
                        'public_remarks': 'Spacious co-op in historic building near Midtown amenities.',
                        'parking_spaces': 0,
                        'parking_type': ParkingType.NONE,
                    },
                    {
                        'listing_id': 'MLS048024',
                        'property_type': PropertyTypeChoices.MANUFACTURED_HOME,
                        'property_sub_type': PropertySubTypeChoices.MOBILE_HOME,
                        'unparsed_address': '808 Oakwood Dr #15, Tyler, TX 75702',
                        'street_number': '808',
                        'street_name': 'Oakwood Dr',
                        'unit_number': '#15',
                        'city': 'Tyler',
                        'state_or_province': 'TX',
                        'postal_code': '75702',
                        'country': 'US',
                        'latitude': 32.35126,
                        'longitude': -95.30106,
                        'bedrooms_total': 3,
                        'bathrooms_total': Decimal('2.0'),
                        'bathrooms_full': 2,
                        'bathrooms_half': 0,
                        'living_area': 1200,
                        'living_area_units': 'SqFt',
                        'year_built': 1990,
                        'stories': 1,
                        'list_price': Decimal('60000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 180,
                        'list_date': date.today() - timedelta(days=180),
                        'public_remarks': 'Affordable mobile home in quiet park with community pool.',
                        'hoa_fee': Decimal('300.00'),
                        'hoa_fee_frequency': HOAFeeFrequencyChoices.MONTHLY,
                        'parking_spaces': 1,
                        'parking_type': ParkingType.COVERED,
                    },
                    {
                        'listing_id': 'MLS049135',
                        'property_type': PropertyTypeChoices.COMMERCIAL_SALE,
                        'property_sub_type': PropertySubTypeChoices.INDUSTRIAL,
                        'unparsed_address': '909 Port Avenue, Baltimore, MD 21230',
                        'street_number': '909',
                        'street_name': 'Port Avenue',
                        'city': 'Baltimore',
                        'state_or_province': 'MD',
                        'postal_code': '21230',
                        'country': 'US',
                        'latitude': 39.290386,
                        'longitude': -76.612190,
                        'living_area': 60000,
                        'living_area_units': 'SqFt',
                        'lot_size_area': Decimal('4.0'),
                        'lot_size_units': 'Acres',
                        'year_built': 1970,
                        'stories': 1,
                        'list_price': Decimal('4500000.00'),
                        'mls_status': MLSStatusChoices.ACTIVE,
                        'days_on_market': 40,
                        'list_date': date.today() - timedelta(days=40),
                        'public_remarks': 'Portside industrial facility with bulkhead and dock access.',
                        'parking_spaces': 50,
                        'parking_type': ParkingType.OPEN,
                        'security_features': True,
                    },
                    {
                        'listing_id': 'MLS050246',
                        'property_type': PropertyTypeChoices.COMMERCIAL_LEASE,
                        'property_sub_type': PropertySubTypeChoices.RETAIL,
                        'unparsed_address': '101 Market Square #200, Chicago, IL 60601',
                        'street_number': '101',
                        'street_name': 'Market Square',
                        'unit_number': '#200',
                        'city': 'Chicago',
                        'state_or_province': 'IL',
                        'postal_code': '60601',
                        'country': 'US',
                        'latitude': 41.883229,
                        'longitude': -87.632398,
                        'living_area': 3500,
                        'living_area_units': 'SqFt',
                        'year_built': 2010,
                        'stories': 1,
                        'list_price': Decimal('12000.00'),
                        'mls_status': MLSStatusChoices.CONTINGENT,
                        'days_on_market': 15,
                        'list_date': date.today() - timedelta(days=15),
                        'public_remarks': 'Upscale retail space in historic building with high foot traffic.',
                        'parking_spaces': 5,
                        'parking_type': ParkingType.ASSIGNED,
                    },
                ]  # end properties_data

                # Initialize counters and detail lists
                created_count = 0
                residential_details = []
                land_details = []
                commercial_details = []
                multi_family_details = []
                # Create Property and Listing objects with new structure
                listing_fields = {
                    'listing_id', 'list_price', 'list_price_low', 'original_list_price',
                    'mls_status', 'status_change_timestamp', 'days_on_market', 'list_date',
                    'expiration_date', 'contract_date', 'close_date', 'cancellation_date',
                    'on_market_date', 'off_market_date', 'public_remarks', 'private_remarks',
                    'virtual_tour_uri', 'property_website_uri', 'compensation_type',
                    'compensation_amount', 'showing_instructions', 'showing_contact_name',
                    'showing_contact_phone', 'syndicate_to_public', 'syndicate_to_broker',
                    'allow_automated_valuation', 'allow_third_party_comments', 'listing_agreement_type',
                    'list_agent', 'co_list_agent', 'list_office', 'co_list_office'
                }
                for i, data in enumerate(properties_data):
                    prop_kwargs = {k: v for k, v in data.items() if k not in listing_fields}
                    list_kwargs = {k: v for k, v in data.items() if k in listing_fields}
                    # assign listing relationships
                    if offices:
                        list_kwargs['list_office'] = offices[i % len(offices)]
                    prop = Property.objects.create(**prop_kwargs)
                    listing = Listing.objects.create(listing_property=prop, **list_kwargs)
                    created_count += 1
                    # Create associated detail records
                    res_data = self._get_residential_details_for_property(prop, listing)
                    if res_data:
                        residential_details.append(ResidentialDetails.objects.create(property=prop, **res_data))
                    land_data = self._get_land_details_for_property(prop, listing)
                    if land_data:
                        land_details.append(LandDetails.objects.create(property=prop, **land_data))
                    comm_data = self._get_commercial_details_for_property(prop, listing)
                    if comm_data:
                        commercial_details.append(CommercialDetails.objects.create(property=prop, **comm_data))
                    mf_data = self._get_multi_family_details_for_property(prop, listing)
                    if mf_data:
                        multi_family_details.append(MultiFamilyDetails.objects.create(property=prop, **mf_data))

                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created {created_count} properties and listings')
                )
                self.stdout.write(
                    self.style.SUCCESS(f'  - {len(residential_details)} residential details')
                )
                self.stdout.write(
                    self.style.SUCCESS(f'  - {len(land_details)} land details')
                )
                self.stdout.write(
                    self.style.SUCCESS(f'  - {len(commercial_details)} commercial details')
                )
                self.stdout.write(
                    self.style.SUCCESS(f'  - {len(multi_family_details)} multi-family details')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'{Property.objects.count()} properties and {Listing.objects.count()} listings already exist, skipping property and listing creation')
                )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error creating properties: {e}')
            )

    def _get_residential_details_for_property(self, prop: Property, listing: Listing) -> dict:
        """Generate residential details based on property characteristics"""
        details = {}

        # Base details on property characteristics
        if listing.listing_id == 'MLS001234':  # Luxury Napa villa
            details = {
                'garage_spaces': Decimal('3.0'),
                'fireplaces_total': 2,
                'cooling': 'Central Air, Zoned',
                'heating': 'Forced Air, Radiant Floor',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Hardwood, Marble, Carpet',
                'roof': 'Tile',
                'view': 'Vineyard, Mountains',
                'basement_yn': True,
                'basement_finished': True,
                'foundation_type': 'slab',
                'electric_service': '200 Amp'
            }
        elif listing.listing_id == 'MLS005678':  # SF Condo
            details = {
                'garage_spaces': Decimal('1.0'),
                'fireplaces_total': 0,
                'cooling': 'Central Air',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Hardwood, Tile',
                'roof': 'Built-up',
                'view': 'City, Bay',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'slab',
                'electric_service': '100 Amp',
                'floor_number': 25
            }
        elif listing.listing_id == 'MLS009012':  # Mill Valley home
            details = {
                'garage_spaces': Decimal('2.0'),
                'fireplaces_total': 1,
                'cooling': 'None',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Hardwood',
                'roof': 'Composition Shingle',
                'view': 'Trees, Hills',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'crawl_space',
                'electric_service': '100 Amp'
            }
        elif listing.listing_id == 'MLS003456':  # Beverly Hills estate
            details = {
                'garage_spaces': Decimal('4.0'),
                'fireplaces_total': 3,
                'cooling': 'Central Air, Zoned',
                'heating': 'Forced Air, Radiant',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Marble, Hardwood, Carpet',
                'roof': 'Tile',
                'view': 'City Lights, Hills',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'slab',
                'electric_service': '400 Amp'
            }
        elif listing.listing_id == 'MLS007890':  # San Diego townhouse
            details = {
                'garage_spaces': Decimal('2.0'),
                'fireplaces_total': 1,
                'cooling': 'Central Air',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Laminate, Tile',
                'roof': 'Composition Shingle',
                'view': 'Ocean, Partial',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'slab',
                'electric_service': '200 Amp'
            }
        elif listing.listing_id == 'MLS014680':  # Palo Alto duplex
            details = {
                'garage_spaces': Decimal('4.0'),
                'fireplaces_total': 2,
                'cooling': 'Central Air',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Hardwood, Tile',
                'roof': 'Composition Shingle',
                'view': 'Garden',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'slab',
                'electric_service': '200 Amp'
            }
        elif listing.listing_id == 'MLS015791':  # Manufactured home
            details = {
                'garage_spaces': Decimal('0.0'),
                'fireplaces_total': 0,
                'cooling': 'Window Units',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Laminate, Vinyl',
                'roof': 'Metal',
                'view': 'Community',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'pier_beam',
                'electric_service': '100 Amp'
            }
        elif listing.listing_id == 'MLS017913':  # Farm house
            details = {
                'garage_spaces': Decimal('3.0'),
                'fireplaces_total': 2,
                'cooling': 'Window Units',
                'heating': 'Forced Air, Wood Stove',
                'water_source': 'Well',
                'sewer': 'Septic',
                'flooring': 'Hardwood, Tile',
                'roof': 'Metal',
                'view': 'Agricultural, Mountains',
                'basement_yn': True,
                'basement_finished': False,
                'foundation_type': 'basement',
                'electric_service': '200 Amp'
            }
        elif listing.listing_id == 'MLS021357':  # Berkeley coop
            details = {
                'garage_spaces': Decimal('0.0'),
                'fireplaces_total': 0,
                'cooling': 'None',
                'heating': 'Radiator',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Hardwood',
                'roof': 'Built-up',
                'view': 'Garden',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'basement',
                'electric_service': '60 Amp',
                'floor_number': 2
            }
        elif listing.listing_id == 'FSBO001':  # Riverside FSBO
            details = {
                'garage_spaces': Decimal('2.0'),
                'fireplaces_total': 1,
                'cooling': 'Central Air',
                'heating': 'Forced Air',
                'water_source': 'Public',
                'sewer': 'Public Sewer',
                'flooring': 'Carpet, Tile',
                'roof': 'Composition Shingle',
                'view': 'Neighborhood',
                'basement_yn': False,
                'basement_finished': False,
                'foundation_type': 'slab',
                'electric_service': '100 Amp'
            }

        return details

    def _get_land_details_for_property(self, prop: Property, listing: Listing):
        """Generate land details based on property characteristics"""
        details = {}

        if listing.listing_id == 'MLS013579':  # Oakland hillside lot
            details = {
                'land_use': 'Residential',
                'topography': 'Hillside, Sloped',
                'soil_type': 'Clay, Rock',
                'fencing': 'Partial',
                'road_surface_type': 'Paved',
                'road_frontage_type': 'Public Road',
                'utilities_available': 'all',
                'water_rights': False,
                'mineral_rights': False
            }
        elif listing.listing_id == 'MLS022468':  # Salinas commercial land
            details = {
                'land_use': 'Commercial',
                'topography': 'Level',
                'soil_type': 'Sandy Loam',
                'fencing': 'None',
                'road_surface_type': 'Paved',
                'road_frontage_type': 'Highway',
                'utilities_available': 'all',
                'water_rights': False,
                'mineral_rights': False
            }
        elif listing.listing_id == 'MLS023579':  # Big Sur recreational
            details = {
                'land_use': 'Recreational',
                'topography': 'Mountainous, Creek',
                'soil_type': 'Rocky, Loam',
                'fencing': 'None',
                'road_surface_type': 'Dirt',
                'road_frontage_type': 'Private Road',
                'utilities_available': 'none',
                'water_rights': True,
                'mineral_rights': True
            }

        return details

    def _get_commercial_details_for_property(self, prop: Property, listing: Listing):
        """Generate commercial details based on property characteristics"""
        details = {}

        if listing.listing_id == 'MLS011223':  # Sacramento office
            details = {
                'business_type': 'Office Building',
                'building_size_sqft': 15000,
                'office_area': 12000,
                'warehouse_area': 0,
                'parking_spaces_total': 60,
                'number_of_floors': 3,
                'parking_ratio': Decimal('4.0'),
                'occupancy_rate': Decimal('95.0'),
                'number_of_tenants': 8,
                'average_rent_per_sqft': Decimal('28.50'),
                'class_of_space': 'B',
                'loading_dock': False
            }
        elif listing.listing_id == 'MLS016802':  # Stockton warehouse
            details = {
                'business_type': 'Warehouse/Distribution',
                'building_size_sqft': 25000,
                'office_area': 2000,
                'warehouse_area': 23000,
                'parking_spaces_total': 25,
                'number_of_floors': 1,
                'parking_ratio': Decimal('1.0'),
                'occupancy_rate': Decimal('100.0'),
                'number_of_tenants': 1,
                'average_rent_per_sqft': Decimal('8.25'),
                'class_of_space': 'C',
                'loading_dock': True
            }
        elif listing.listing_id == 'MLS018024':  # Bakersfield retail
            details = {
                'business_type': 'Retail',
                'building_size_sqft': 2500,
                'office_area': 200,
                'warehouse_area': 0,
                'parking_spaces_total': 15,
                'number_of_floors': 1,
                'parking_ratio': Decimal('6.0'),
                'occupancy_rate': Decimal('0.0'),
                'number_of_tenants': 0,
                'average_rent_per_sqft': Decimal('21.60'),
                'class_of_space': 'B',
                'loading_dock': False
            }
        elif listing.listing_id == 'MLS020246':  # Ventura mixed-use
            details = {
                'business_type': 'Mixed Use',
                'building_size_sqft': 8500,
                'office_area': 3000,
                'warehouse_area': 0,
                'parking_spaces_total': 12,
                'number_of_floors': 3,
                'parking_ratio': Decimal('1.4'),
                'occupancy_rate': Decimal('85.0'),
                'number_of_tenants': 5,
                'average_rent_per_sqft': Decimal('24.00'),
                'class_of_space': 'B',
                'loading_dock': False
            }

        return details

    def _get_multi_family_details_for_property(self, prop: Property, listing: Listing):
        """Generate multi-family details based on property characteristics"""
        details = {}

        if listing.listing_id == 'MLS014680':  # Palo Alto duplex
            details = {
                'total_units': 2,
                'studio_units': 0,
                'one_bedroom_units': 0,
                'two_bedroom_units': 0,
                'three_bedroom_units': 2,
                'total_building_area': 3200.0,
                'number_buildings': 1,
                'laundry_type': 'in_unit',
                'annual_gross_income': Decimal('120000.00'),
                'annual_operating_expenses': Decimal('35000.00'),
                'cap_rate': Decimal('3.04')
            }
        elif listing.listing_id == 'MLS019135':  # Santa Barbara fourplex
            details = {
                'total_units': 4,
                'studio_units': 0,
                'one_bedroom_units': 0,
                'two_bedroom_units': 4,
                'three_bedroom_units': 0,
                'total_building_area': 4000.0,
                'number_buildings': 1,
                'laundry_type': 'common_area',
                'annual_gross_income': Decimal('156000.00'),
                'annual_operating_expenses': Decimal('42000.00'),
                'cap_rate': Decimal('5.18')
            }

        return details

    def create_showings(self):
        """Create sample showings"""
        try:
            if Showing.objects.count() == 0:
                # Get available agents and properties
                agents = list(User.objects.filter(role__name='Agent'))
                brokers = list(User.objects.filter(role__name='Broker'))
                all_agents = agents + brokers  # Include brokers as potential showing agents

                # Get existing properties and listings
                properties = list(Property.objects.all()[:20])  # Limit to first 20 properties
                listings = list(Listing.objects.filter(mls_status=MLSStatusChoices.ACTIVE)[:15])

                if not all_agents:
                    self.stdout.write(
                        self.style.WARNING('No agents found, creating showings with admin user')
                    )
                    admin_email = os.environ['ADMIN_EMAIL']
                    admin_user = User.objects.get(email=admin_email)
                    all_agents = [admin_user]

                # Sample client data
                clients_data = [
                    {'name': 'John and Mary Smith', 'phone': '(555) 234-5678', 'email': 'jmsmith@email.com'},
                    {'name': 'Sarah Johnson', 'phone': '(555) 345-6789', 'email': 'sarah.j@email.com'},
                    {'name': 'Mike and Lisa Davis', 'phone': '(555) 456-7890', 'email': 'davis.family@email.com'},
                    {'name': 'Robert Wilson', 'phone': '(555) 567-8901', 'email': 'rwilson@email.com'},
                    {'name': 'Jennifer Brown', 'phone': '(555) 678-9012', 'email': 'jen.brown@email.com'},
                    {'name': 'David and Amy Martinez', 'phone': '(555) 789-0123', 'email': 'martinez@email.com'},
                    {'name': 'Chris Thompson', 'phone': '(555) 890-1234', 'email': 'cthompson@email.com'},
                    {'name': 'Laura Garcia', 'phone': '(555) 901-2345', 'email': 'laura.garcia@email.com'},
                    {'name': 'Kevin Lee', 'phone': '(555) 012-3456', 'email': 'klee@email.com'},
                    {'name': 'Michelle White', 'phone': '(555) 123-4567', 'email': 'mwhite@email.com'},
                ]

                # Create diverse showings
                showings_data = []
                base_date = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)

                for i in range(30):  # Create 30 showings
                    # Cycle through available data
                    property_obj = properties[i % len(properties)]
                    listing_obj = listings[i % len(listings)] if listings else None
                    agent = all_agents[i % len(all_agents)]
                    client = clients_data[i % len(clients_data)]

                    # Generate showing date (mix of past, present, and future)
                    days_offset = (i - 15)  # Range from -15 to +14 days
                    showing_date = base_date + timedelta(days=days_offset)

                    # Generate showing time (business hours)
                    hour = 9 + (i % 8)  # Hours between 9 AM and 4 PM
                    showing_datetime = showing_date.replace(hour=hour, minute=0)

                    # Determine status based on date
                    if days_offset < -7:
                        status = ShowingStatusChoices.COMPLETED
                    elif days_offset < -3:
                        status = ShowingStatusChoices.CONFIRMED
                    elif days_offset < 0:
                        status = ShowingStatusChoices.CANCELED if i % 10 == 9 else ShowingStatusChoices.COMPLETED
                    else:
                        status = ShowingStatusChoices.SCHEDULED

                    # Determine showing type
                    showing_types = [
                        ShowingTypeChoices.IN_PERSON,
                        ShowingTypeChoices.VIRTUAL,
                        ShowingTypeChoices.OPEN_HOUSE,
                        ShowingTypeChoices.BROKER_PREVIEW
                    ]
                    showing_type = showing_types[i % len(showing_types)]

                    # Create showing data
                    showing_data = {
                        'date': showing_datetime,
                        'duration': timedelta(hours=1),  # 1 hour duration
                        'status': status,
                        'type': showing_type,
                        'agent': agent,
                        'client_name': client['name'],
                        'client_phone': client['phone'],
                        'client_email': client['email'],
                        'is_prequalified': i % 3 == 0,  # Every 3rd client is prequalified
                        'feedback_requested': status == ShowingStatusChoices.COMPLETED,
                        'showing_property': property_obj,
                        'listing': listing_obj,
                        'access_instructions': f'Lockbox located at front door. Code will be provided 30 minutes before showing.',
                        'lockbox_code': f'{1000 + i:04d}',  # Generate 4-digit codes
                        'notify_listing_agent': True,
                        'notify_seller': showing_type != ShowingTypeChoices.BROKER_PREVIEW,
                    }

                    # Add feedback for completed showings
                    if status == ShowingStatusChoices.COMPLETED and i % 2 == 0:  # Half of completed showings have feedback
                        showing_data.update({
                            'feedback_received': True,
                            'feedback_date': showing_datetime + timedelta(hours=2),
                            'property_condition_rating': (i % 5) + 1,  # 1-5 rating
                            'location_rating': ((i + 1) % 5) + 1,
                            'price_rating': ((i + 2) % 5) + 1,
                            'overall_interest_rating': ((i + 3) % 5) + 1,
                            'likes': 'Great location and natural light',
                            'dislikes': 'Could use some updates',
                            'general_comments': 'Overall positive impression of the property',
                            'interested_in_offers': i % 4 == 0,  # 25% interested in making offers
                            'followup_date': showing_datetime + timedelta(days=1) if i % 4 == 0 else None,
                        })

                    showings_data.append(showing_data)

                # Create showings
                created_count = 0
                for showing_data in showings_data:
                    showing = Showing.objects.create(**showing_data)
                    created_count += 1

                self.stdout.write(
                    self.style.SUCCESS(f'Successfully created {created_count} sample showings')
                )

                # Show summary by status
                status_counts = {}
                for status_choice in ShowingStatusChoices:
                    count = Showing.objects.filter(status=status_choice).count()
                    if count > 0:
                        status_counts[status_choice.label] = count

                for status, count in status_counts.items():
                    self.stdout.write(
                        self.style.SUCCESS(f'  - {count} {status.lower()} showings')
                    )

            else:
                self.stdout.write(
                    self.style.WARNING(f'{Showing.objects.count()} showings already exist, skipping showing creation')
                )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error creating showings: {e}')
            )
