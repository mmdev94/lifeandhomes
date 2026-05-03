import os
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from datetime import date, timedelta
import random

from users.models import Role

User = get_user_model()


class Command(BaseCommand):
    help = 'Create complete seed data for a specific user to view properties'

    def add_arguments(self, parser):
        parser.add_argument(
            '--user-email',
            type=str,
            required=True,
            help='Email of the user to seed data for'
        )
        parser.add_argument(
            '--properties-count',
            type=int,
            default=10,
            help='Number of properties to create (default: 10)'
        )
        parser.add_argument(
            '--user-password',
            type=str,
            default='testuser123',
            help='Password for new user (default: testuser123)'
        )

    def handle(self, *args, **options):
        try:
            with transaction.atomic():
                user = self.get_or_create_user(options)
                
                # Always create office and broker profile for complete setup
                office = self.create_user_office(user, options)
                broker = self.create_user_broker(user, office, options)
                self.create_user_properties(user, office, options)
                
                self.stdout.write(
                    self.style.SUCCESS(
                        f'\n✅ Complete setup created for user: {user.email}'
                    )
                )
                self.stdout.write(
                    self.style.SUCCESS(
                        f'📧 Login with: {user.email} / {options["user_password"] if hasattr(user, "_created") else "[existing password]"}'
                    )
                )
                self.stdout.write(
                    self.style.SUCCESS(
                        f'🏢 Office: {office.office_name}'
                    )
                )
                self.stdout.write(
                    self.style.SUCCESS(
                        f'🏠 Properties: {options["properties_count"]} created'
                    )
                )
                
        except Exception as e:
            raise CommandError(f'Error creating user seed data: {e}')

    def get_or_create_user(self, options):
        """Get existing user or create new one with broker role"""
        email = options['user_email']
        
        # Get the broker role from the database
        try:
            broker_role = Role.objects.get(name='Broker')
        except Role.DoesNotExist:
            raise CommandError('Broker role not found. Please run the main seed_data command first to create roles.')
        
        try:
            user = User.objects.get(email=email)
            # Update role to broker if not already
            if user.role != broker_role:
                user.role = broker_role
                user.save()
                self.stdout.write(f'📝 Updated existing user to broker role: {email}')
            else:
                self.stdout.write(f'👤 Using existing broker user: {email}')
            return user
        except User.DoesNotExist:
            # Create new user with broker role
            username = email.split('@')[0]
            # Ensure unique username
            base_username = username
            counter = 1
            while User.objects.filter(username=username).exists():
                username = f"{base_username}_{counter}"
                counter += 1
                
            user = User.objects.create_user(
                username=username,
                email=email,
                password=options['user_password'],
                role=broker_role,
                first_name=username.title(),
                last_name='Test'
            )
            user._created = True  # Mark as newly created
            self.stdout.write(
                self.style.SUCCESS(f'👤 Created new broker user: {email}')
            )
            return user

    def create_user_office(self, user, options):
        """Create office for the user"""
        try:
            from brokerages.models import Office
            
            # Check if user already has an office through broker profile
            try:
                from brokerages.models import Broker
                existing_broker = Broker.objects.get(user=user)
                self.stdout.write(f'🏢 Using existing office: {existing_broker.office.office_name}')
                return existing_broker.office
            except Broker.DoesNotExist:
                pass
            
            # Generate office data based on user info
            username = user.email.split('@')[0]
            domain = user.email.split('@')[1].split('.')[0]
            
            # Generate unique office_mls_id
            base_office_mls_id = f'USR{user.id:03d}'
            office_mls_id = base_office_mls_id
            counter = 1
            while Office.objects.filter(office_mls_id=office_mls_id).exists():
                office_mls_id = f'{base_office_mls_id}_{counter}'
                counter += 1
            
            office_data = {
                'office_mls_id': office_mls_id,
                'office_name': f'{username.title()} Real Estate',
                'office_status': 'Active',
                'office_phone': f'555-{random.randint(100, 999)}-{random.randint(1000, 9999)}',
                'office_email': f'office@{domain}.com',
                'office_address1': f'{random.randint(100, 999)} {random.choice(["Main", "Oak", "Pine", "Elm", "Market"])} Street',
                'office_city': random.choice(['San Francisco', 'Los Angeles', 'San Diego', 'Sacramento', 'Oakland']),
                'office_state_or_province': 'CA',
                'office_postal_code': f'9{random.randint(1000, 9999)}',
                'office_country': 'US',
                'office_type': 'Independent',
                'office_website': f'https://{username}-realty.com',
                'license_number': f'CAL-BRE-{random.randint(10000000, 99999999)}',
                'license_state': 'CA'
            }
            
            office = Office.objects.create(**office_data)
            self.stdout.write(
                self.style.SUCCESS(f'🏢 Created office: {office.office_name}')
            )
            return office
            
        except Exception as e:
            raise CommandError(f'Error creating office: {e}')

    def create_user_broker(self, user, office, options):
        """Create broker profile for the user"""
        try:
            from brokerages.models import Broker
            
            # Check if broker profile already exists
            try:
                broker = Broker.objects.get(user=user)
                self.stdout.write(f'👨‍💼 Using existing broker profile')
                return broker
            except Broker.DoesNotExist:
                pass
            
            # Generate unique member_mls_id
            base_mls_id = f'BRK{user.id:03d}'
            member_mls_id = base_mls_id
            counter = 1
            while Broker.objects.filter(member_mls_id=member_mls_id).exists():
                member_mls_id = f'{base_mls_id}_{counter}'
                counter += 1
            
            broker_data = {
                'user': user,
                'office': office,
                'member_mls_id': member_mls_id,
                'member_status': 'Active',
                'member_first_name': user.first_name,
                'member_last_name': user.last_name,
                'member_email': user.email,
                'member_phone': f'555-{random.randint(100, 999)}-{random.randint(1000, 9999)}',
                'member_license_number': f'CAL-LIC-{random.randint(100000, 999999)}',
                'member_license_state': 'CA',
                'broker_license_number': f'CAL-BRK-{random.randint(100000, 999999)}',
                'years_experience': random.randint(5, 25),
                'specialties': random.choice([
                    'Residential sales, First-time buyers',
                    'Luxury homes, Investment properties',
                    'Commercial real estate, Land development',
                    'Condominiums, Urban properties',
                    'Waterfront properties, Vacation homes'
                ]),
                'bio': f'{user.first_name} {user.last_name} is a dedicated real estate professional serving the California market.'
            }
            
            broker = Broker.objects.create(**broker_data)
            self.stdout.write(
                self.style.SUCCESS(f'👨‍💼 Created broker profile')
            )
            return broker
            
        except Exception as e:
            raise CommandError(f'Error creating broker profile: {e}')

    def create_user_properties(self, user, office, options):
        """Create varied properties for the user"""
        try:
            from properties.models import Property
            
            count = options['properties_count']
            
            # Property templates with realistic variety
            property_templates = [
                {
                    'property_type': 'Residential',
                    'property_sub_type': 'SingleFamilyResidence',
                    'bedrooms_total': random.randint(3, 5),
                    'bathrooms_total': random.choice([2.0, 2.5, 3.0, 3.5, 4.0]),
                    'living_area': random.randint(1800, 4000),
                    'lot_size_area': round(random.uniform(0.2, 1.5), 2),
                    'lot_size_units': 'Acres',
                    'year_built': random.randint(1990, 2023),
                    'price_range': (800000, 2500000)
                },
                {
                    'property_type': 'Residential',
                    'property_sub_type': 'Condominium',
                    'bedrooms_total': random.randint(1, 3),
                    'bathrooms_total': random.choice([1.0, 1.5, 2.0, 2.5]),
                    'living_area': random.randint(800, 1800),
                    'year_built': random.randint(2000, 2023),
                    'price_range': (500000, 1200000)
                },
                {
                    'property_type': 'Residential',
                    'property_sub_type': 'Townhouse',
                    'bedrooms_total': random.randint(2, 4),
                    'bathrooms_total': random.choice([1.5, 2.0, 2.5, 3.0]),
                    'living_area': random.randint(1200, 2200),
                    'year_built': random.randint(1985, 2020),
                    'price_range': (600000, 1500000)
                },
                {
                    'property_type': 'Commercial',
                    'property_sub_type': 'Office',
                    'living_area': random.randint(3000, 15000),
                    'year_built': random.randint(1980, 2020),
                    'price_range': (1500000, 4000000)
                },
                {
                    'property_type': 'Land',
                    'property_sub_type': 'ResidentialLand',
                    'lot_size_area': round(random.uniform(0.5, 3.0), 2),
                    'lot_size_units': 'Acres',
                    'price_range': (300000, 800000)
                }
            ]
            
            # California cities with realistic coordinates
            cities = [
                ('San Francisco', 'CA', '94102', 37.7749, -122.4194),
                ('Los Angeles', 'CA', '90210', 34.0522, -118.2437),
                ('San Diego', 'CA', '92101', 32.7157, -117.1611),
                ('Sacramento', 'CA', '95814', 38.5816, -121.4944),
                ('Oakland', 'CA', '94612', 37.8044, -122.2712),
                ('San Jose', 'CA', '95110', 37.3382, -121.8863),
                ('Fresno', 'CA', '93721', 36.7378, -119.7871),
            ]
            
            street_names = ['Main', 'Oak', 'Pine', 'Elm', 'Market', 'First', 'Broadway', 'Park', 'Hill', 'Sunset', 'Ocean', 'Valley']
            street_suffixes = ['Street', 'Avenue', 'Boulevard', 'Drive', 'Lane', 'Road', 'Way', 'Circle', 'Court']
            
            properties_to_create = []
            
            for i in range(count):
                template = random.choice(property_templates)
                city, state, postal_code, lat, lng = random.choice(cities)
                street_name = random.choice(street_names)
                street_suffix = random.choice(street_suffixes)
                street_number = str(random.randint(100, 9999))
                
                # Generate realistic price
                min_price, max_price = template['price_range']
                list_price = random.randint(min_price, max_price)
                
                # Sometimes have price reductions
                original_price = list_price
                if random.random() < 0.3:  # 30% chance of price reduction
                    original_price = int(list_price * random.uniform(1.05, 1.15))
                
                days_on_market = random.randint(1, 90)
                
                property_data = {
                    'listing_id': f'USR{user.id:03d}{i+1:03d}',
                    'list_agent': user,
                    'list_office': office,
                    'unparsed_address': f'{street_number} {street_name} {street_suffix}, {city}, {state} {postal_code}',
                    'street_number': street_number,
                    'street_name': street_name,
                    'street_suffix': street_suffix,
                    'city': city,
                    'state_or_province': state,
                    'postal_code': postal_code,
                    'country': 'US',
                    'latitude': lat + random.uniform(-0.05, 0.05),
                    'longitude': lng + random.uniform(-0.05, 0.05),
                    'living_area_units': 'SqFt',
                    'list_price': list_price,
                    'original_list_price': original_price,
                    'mls_status': random.choice(['Active'] * 7 + ['Pending'] * 2 + ['Sold'] * 1),  # Mostly active
                    'days_on_market': days_on_market,
                    'list_date': date.today() - timedelta(days=days_on_market),
                    'public_remarks': self.generate_property_description(template, city),
                    'virtual_tour_uri': f'https://example.com/tour-{user.id}-{i+1}',
                    'property_website_uri': f'https://example.com/property-{user.id}-{i+1}',
                }
                
                # Add template-specific fields
                for key, value in template.items():
                    if key != 'price_range':
                        property_data[key] = value
                
                properties_to_create.append(Property(**property_data))
            
            Property.objects.bulk_create(properties_to_create)
            
            self.stdout.write(
                self.style.SUCCESS(f'🏠 Created {count} properties for user: {user.email}')
            )
            
        except Exception as e:
            raise CommandError(f'Error creating properties: {e}')

    def generate_property_description(self, template, city):
        """Generate realistic property descriptions"""
        descriptions = {
            'SingleFamilyResidence': [
                f'Beautiful single-family home in desirable {city} neighborhood. Perfect for families with spacious rooms and modern amenities.',
                f'Stunning family residence featuring updated kitchen, hardwood floors, and private backyard. Great location in {city}.',
                f'Charming home with excellent curb appeal and move-in ready condition. Prime {city} location with top-rated schools nearby.'
            ],
            'Condominium': [
                f'Modern condo with city views and premium building amenities. Convenient {city} location near shopping and dining.',
                f'Stylish condominium featuring open floor plan and in-unit laundry. Perfect urban living in the heart of {city}.',
                f'Luxury condo with high-end finishes and building concierge. Excellent {city} location with easy transit access.'
            ],
            'Townhouse': [
                f'Spacious townhouse with private garage and patio. Great {city} community with parks and recreation nearby.',
                f'Well-maintained townhome featuring multiple levels and modern updates. Desirable {city} location.',
                f'Beautiful townhouse with end-unit privacy and extra windows. Excellent {city} neighborhood.'
            ],
            'Office': [
                f'Prime commercial office space in growing {city} business district. Excellent visibility and parking.',
                f'Professional office building with modern amenities and flexible floor plans. Strategic {city} location.',
                f'Class A office space with high-end finishes and building services. Premier {city} address.'
            ],
            'ResidentialLand': [
                f'Exceptional building lot with utilities available. Perfect opportunity to build your dream home in {city}.',
                f'Prime residential land in established {city} neighborhood. Ready for custom home construction.',
                f'Beautiful lot with mature trees and level building pad. Great {city} location for new construction.'
            ]
        }
        
        property_type = template.get('property_sub_type', 'SingleFamilyResidence')
        return random.choice(descriptions.get(property_type, descriptions['SingleFamilyResidence']))
