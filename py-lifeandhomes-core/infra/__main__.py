import pulumi
import pulumi_aws as aws
import pulumi_awsx as awsx
import json
import tldextract
import os
from load_balancer import add_alb
from redis import add_redis
from s3_media import add_s3_media

# Configuration - Secrets for database and Django app
config = pulumi.Config()
db_password = config.require_secret("db-password")
django_secret = config.require_secret("django-secret")
sentry_dsn = config.get_secret("sentry-dsn")  # Optional secret
subdomain = config.require("subdomain")
frontend_domain = config.get("frontend-domain", subdomain)  # Default to same as backend

# Stripe configuration
stripe_live_mode = config.get_bool("stripe-live-mode", False)
stripe_test_secret_key = config.require_secret("stripe-test-secret-key")
stripe_live_secret_key = config.require_secret("stripe-live-secret-key")
stripe_test_public_key = config.require_secret("stripe-test-public-key")
stripe_live_public_key = config.require_secret("stripe-live-public-key")

# Admin user configuration
admin_user = config.require_secret("admin-user")
admin_email = config.require_secret("admin-email")
admin_pass = config.require_secret("admin-pass")


# Extract the root domain for CSRF cookie sharing
extract = tldextract.extract(frontend_domain)
csrf_domain = extract.top_domain_under_public_suffix

# Reference bootstrap stack to get the GitHub Actions role and SSH key
bootstrap_stack = pulumi.StackReference("lifeandhomes-bootstrap",
    stack_name="bytewise/lifeandhomes-bootstrap/dev")
github_actions_role_arn = bootstrap_stack.get_output("github_actions_role_arn")
hosted_zone_id = bootstrap_stack.get_output("hosted_zone_id")
bootstrap_subdomain = bootstrap_stack.get_output("subdomain")
ssh_key_name = bootstrap_stack.get_output("ssh_key_name")

# VPC with public subnets only
# We're using public subnets instead of private + NAT gateways for simplified networking
# Security is maintained through strict security groups that only allow specific traffic
vpc = awsx.ec2.Vpc("vpc", 
    awsx.ec2.VpcArgs(
        cidr_block="10.0.0.0/16",
        number_of_availability_zones=2,
        # Disable NAT gateways - we'll use public subnets with security groups
        nat_gateways=awsx.ec2.NatGatewayConfigurationArgs(
            strategy="None"
        )
    ))

# Create SSL certificate
certificate = aws.acm.Certificate("ssl-cert",
    domain_name=subdomain,
    validation_method="DNS")

# Create Route53 validation record
# For a single domain, there's typically only one validation record needed
cert_validation_record = aws.route53.Record("cert-validation",
    zone_id=hosted_zone_id,
    name=certificate.domain_validation_options.apply(lambda opts: opts[0]["resource_record_name"]),
    type=certificate.domain_validation_options.apply(lambda opts: opts[0]["resource_record_type"]),
    records=[certificate.domain_validation_options.apply(lambda opts: opts[0]["resource_record_value"])],
    ttl=300)

# Wait for certificate validation
cert_validation = aws.acm.CertificateValidation("cert-validation",
    certificate_arn=certificate.arn,
    validation_record_fqdns=[cert_validation_record.fqdn])

# Database security group - allows PostgreSQL traffic from VPC and Tailscale
db_security_group = aws.ec2.SecurityGroup("db-sg",
    vpc_id=vpc.vpc_id,
    ingress=[aws.ec2.SecurityGroupIngressArgs(
        from_port=5432,
        to_port=5432,
        protocol="tcp",
        cidr_blocks=[
            "10.0.0.0/16",      # VPC traffic
            "100.64.0.0/10",    # Tailscale CGNAT range
        ],
        description="PostgreSQL access from VPC and Tailscale"
    )],
    egress=[aws.ec2.SecurityGroupEgressArgs(
        from_port=0,
        to_port=0,
        protocol="-1",
        cidr_blocks=["0.0.0.0/0"]
    )])

# ECS security group - only allows traffic from load balancer
# This is our main security mitigation for using public subnets
ecs_security_group = aws.ec2.SecurityGroup("ecs-sg",
    vpc_id=vpc.vpc_id,
    ingress=[
        # Only allow HTTP traffic from the load balancer on port 8000
        # We'll reference the ALB security group after it's created
        aws.ec2.SecurityGroupIngressArgs(
            from_port=8000,
            to_port=8000,
            protocol="tcp",
            cidr_blocks=["10.0.0.0/16"]  # Temporary - will be updated to ALB SG
        )
    ],
    egress=[
        # Allow outbound for package downloads, DB access, etc.
        aws.ec2.SecurityGroupEgressArgs(
            from_port=0,
            to_port=0,
            protocol="-1",
            cidr_blocks=["0.0.0.0/0"]
        )
    ])

# Database subnet group - uses private subnets for database isolation
db_subnet_group = aws.rds.SubnetGroup("db-subnet-group",
    subnet_ids=vpc.private_subnet_ids)

# PostgreSQL database - isolated in private subnets with restricted access
database = aws.rds.Instance("postgres-db",
    engine="postgres",
    engine_version="16.4",  # PostgreSQL 16.4 - closer to local version 17
    instance_class="db.t3.micro",  # Small instance size suitable for development
    allocated_storage=20,
    db_name="lifeandhomes",
    username="postgres",
    password=db_password,
    vpc_security_group_ids=[db_security_group.id],
    db_subnet_group_name=db_subnet_group.name,
    skip_final_snapshot=True)  # For development - remove in production

# ECR repository for storing Docker images
repository = awsx.ecr.Repository(
    "repository",
    awsx.ecr.RepositoryArgs(
        force_delete=True  # For development - allows easy cleanup
    ),
)

# Build and push Docker image to ECR
image = awsx.ecr.Image(
    "image",
    awsx.ecr.ImageArgs(
        repository_url=repository.url, 
        context="../",  # Point to parent directory where Dockerfile is located
        platform="linux/amd64"  # Ensure compatibility with Fargate
    ),
)

# ECS cluster for running containerized applications
cluster = aws.ecs.Cluster("cluster")

# Create custom target group with health check
target_group = aws.lb.TargetGroup("target-group",
    port=8000,
    protocol="HTTP",
    vpc_id=vpc.vpc_id,
    target_type="ip",
    health_check=aws.lb.TargetGroupHealthCheckArgs(
        enabled=True,
        healthy_threshold=2,
        unhealthy_threshold=3,
        timeout=10,
        interval=30,
        path="/health-check/",
        matcher="200",
        protocol="HTTP"
    ))

# Create Redis cluster for caching and sessions
redis_cluster = add_redis(vpc)

# Create S3 bucket and IAM resources for media storage
s3_resources = add_s3_media(subdomain, frontend_domain)

# Tailscale security group
tailscale_sg = aws.ec2.SecurityGroup("tailscale-sg",
    description="Security group for Tailscale subnet router",
    vpc_id=vpc.vpc_id,
    ingress=[
        aws.ec2.SecurityGroupIngressArgs(
            protocol="tcp",
            from_port=22,
            to_port=22,
            cidr_blocks=["0.0.0.0/0"],
            description="SSH access"
        ),
        aws.ec2.SecurityGroupIngressArgs(
            protocol="udp",
            from_port=41641,
            to_port=41641,
            cidr_blocks=["0.0.0.0/0"],
            description="Tailscale"
        ),
    ],
    egress=[
        aws.ec2.SecurityGroupEgressArgs(
            protocol="-1",
            from_port=0,
            to_port=0,
            cidr_blocks=["0.0.0.0/0"],
        )
    ]
)

# Get latest Amazon Linux 2 AMI
ami = aws.ec2.get_ami(
    most_recent=True,
    owners=["amazon"],
    filters=[
        aws.ec2.GetAmiFilterArgs(name="name", values=["amzn2-ami-hvm-*-x86_64-gp2"]),
        aws.ec2.GetAmiFilterArgs(name="virtualization-type", values=["hvm"]),
    ]
)

# User data for Tailscale setup
user_data = """#!/bin/bash
yum update -y
curl -fsSL https://tailscale.com/install.sh | sh
systemctl enable tailscaled
systemctl start tailscaled

# Enable IP forwarding for subnet routing
echo 'net.ipv4.ip_forward = 1' >> /etc/sysctl.conf
echo 'net.ipv6.conf.all.forwarding = 1' >> /etc/sysctl.conf
sysctl -p

# Install PostgreSQL client for testing
amazon-linux-extras install postgresql14 -y

# Create setup script
cat > /home/ec2-user/setup-tailscale.sh << 'EOF'
#!/bin/bash
echo "Run this command to connect to Tailscale and enable subnet routing:"
echo "sudo tailscale up --advertise-routes=10.0.0.0/16 --accept-routes"
echo ""
echo "After running this, approve the subnet routes in your Tailscale admin console"
EOF
chmod +x /home/ec2-user/setup-tailscale.sh
"""

# Tailscale subnet router instance
tailscale_instance = aws.ec2.Instance("tailscale-subnet-router",
    instance_type="t3.micro",
    ami=ami.id,
    key_name=ssh_key_name,  # Reference from bootstrap stack
    vpc_security_group_ids=[tailscale_sg.id],
    subnet_id=vpc.public_subnet_ids[0],
    associate_public_ip_address=True,
    user_data=user_data,
    opts=pulumi.ResourceOptions(
        protect=True,  # Resource protection
        ignore_changes=["ami"]  # Ignore AMI changes to prevent forced replacements during S3 media feature deployment
                               # AMI updates would disconnect existing Tailscale connections and require manual reconfiguration
                               # Update AMI manually during maintenance windows when ready to handle reconnection
    ),
    tags={
        "Name": "Tailscale Subnet Router - Life and Homes",
        "Purpose": "Database Access via Tailscale"
    }
)

# Create Application Load Balancer with HTTPS and health checks
lb = add_alb(vpc, target_group, cert_validation)

# Create an explicit task role for the ECS service
task_role = aws.iam.Role("ecs-task-role",
    assume_role_policy=json.dumps({
        "Version": "2012-10-17",
        "Statement": [{
            "Action": "sts:AssumeRole",
            "Principal": {
                "Service": "ecs-tasks.amazonaws.com"
            },
            "Effect": "Allow"
        }]
    })
)

# Attach the S3 policy to the task role
s3_policy_attachment = aws.iam.RolePolicyAttachment("ecs-s3-policy-attachment",
    role=task_role.name,
    policy_arn=s3_resources["s3_policy"].arn)

# ECS Fargate service - runs our Django application
# Using public subnets with strict security groups instead of private + NAT
# This simplifies networking while maintaining security through controlled access
service = awsx.ecs.FargateService(
    "service",
    awsx.ecs.FargateServiceArgs(
        cluster=cluster.arn,
        network_configuration=aws.ecs.ServiceNetworkConfigurationArgs(
            subnets=vpc.public_subnet_ids,  # Public subnets for simplified networking
            assign_public_ip=True,  # Required for public subnets
            security_groups=[ecs_security_group.id]  # Strict security group
        ),
        task_definition_args=awsx.ecs.FargateServiceTaskDefinitionArgs(
            task_role=task_role,
            container=awsx.ecs.TaskDefinitionContainerDefinitionArgs(
                name="lifeandhomes",
                image=image.image_uri,
                cpu=1024,
                memory=2048,
                essential=True,
                environment=[
                    {"name": "DEBUG", "value": "True"},
                    {"name": "DJANGO_SECRET_KEY", "value": django_secret},
                    {"name": "DATABASE_URL", "value": pulumi.Output.concat(
                        "postgres://postgres:", db_password, "@", 
                        database.endpoint, "/lifeandhomes")},
                    {"name": "REDIS_URL", "value": pulumi.Output.concat(
                        "redis://", redis_cluster.primary_endpoint_address, ":6379/1")},
                    {"name": "HEALTH_CHECK_REDIS_URL", "value": pulumi.Output.concat(
                        "redis://", redis_cluster.primary_endpoint_address, ":6379/1")},
                    {"name": "ALLOWED_HOSTS", "value": pulumi.Output.concat(
                        subdomain, ",", lb.dns_name, ",", frontend_domain, ",localhost,127.0.0.1,.amazonaws.com")},
                    {"name": "CORS_ALLOWED_ORIGINS", "value": pulumi.Output.concat(
                        "https://", frontend_domain,
                        ",http://localhost:5173",
                        ",http://127.0.0.1:5173"
                    )},
                    {"name": "CSRF_TRUSTED_ORIGINS", "value": pulumi.Output.concat(
                        "https://", frontend_domain, 
                        ",https://", subdomain,
                        ",https://", subdomain.lower(),  # Add lowercase version
                        ",http://localhost:5173",
                        ",http://127.0.0.1:5173"
                    )},
                    {"name": "CSRF_COOKIE_DOMAIN", "value": f".{csrf_domain}"},
                    {"name": "EMAIL_BACKEND", "value": "django.core.mail.backends.dummy.EmailBackend"},
                    {"name": "FRONTEND_URL", "value": pulumi.Output.concat("https://", frontend_domain)},
                    {"name": "SENTRY_DSN", "value": sentry_dsn or ""},
                    {"name": "STRIPE_LIVE_MODE", "value": str(stripe_live_mode).lower()},
                    {"name": "STRIPE_TEST_SECRET_KEY", "value": stripe_test_secret_key},
                    {"name": "STRIPE_LIVE_SECRET_KEY", "value": stripe_live_secret_key},
                    {"name": "STRIPE_TEST_PUBLIC_KEY", "value": stripe_test_public_key},
                    {"name": "STRIPE_LIVE_PUBLIC_KEY", "value": stripe_live_public_key},
                    {"name": "ADMIN_USER", "value": admin_user},
                    {"name": "ADMIN_EMAIL", "value": admin_email},
                    {"name": "ADMIN_PASS", "value": admin_pass},
                    {"name": "USE_S3", "value": "True"},
                    {"name": "AWS_STORAGE_BUCKET_NAME", "value": s3_resources["bucket"].bucket},
                    {"name": "AWS_S3_REGION_NAME", "value": "us-east-1"},
                ],
                port_mappings=[
                    awsx.ecs.TaskDefinitionPortMappingArgs(
                        container_port=8000,
                        host_port=8000,
                        target_group=target_group,
                    )
                ],
            ),
        ),
    ),
)

# Create Route53 record pointing to the load balancer
app_record = aws.route53.Record("app-record",
    zone_id=hosted_zone_id,
    name=subdomain,
    type="A",
    aliases=[aws.route53.RecordAliasArgs(
        name=lb.dns_name,
        zone_id=lb.zone_id,
        evaluate_target_health=True
    )])

# Exports - useful outputs for debugging and integration
pulumi.export("url", pulumi.Output.concat("https://", subdomain))
pulumi.export("database_endpoint", database.endpoint)
pulumi.export("redis_endpoint", redis_cluster.primary_endpoint_address)
pulumi.export("vpc_id", vpc.vpc_id)
pulumi.export("ecr_repository_name", repository.repository.name)
pulumi.export("ecr_repository_url", repository.url)
pulumi.export("ecs_cluster_name", cluster.name)
pulumi.export("ecs_service_name", service.service.name)
pulumi.export("github_actions_role_arn", github_actions_role_arn)
pulumi.export("domain_name", subdomain)

# Tailscale exports
pulumi.export("tailscale_instance_id", tailscale_instance.id)
pulumi.export("tailscale_public_ip", tailscale_instance.public_ip)
pulumi.export("tailscale_private_ip", tailscale_instance.private_ip)
pulumi.export("ssh_connection_command", pulumi.Output.concat(
    "ssh -i ./", ssh_key_name, ".pem ec2-user@", tailscale_instance.public_ip
))
pulumi.export("tailscale_setup_command", "sudo tailscale up --advertise-routes=10.0.0.0/16 --accept-routes")
pulumi.export("database_connection_via_tailscale", pulumi.Output.concat(
    "postgresql://postgres:", db_password, "@", database.endpoint, "/lifeandhomes"
))
pulumi.export("ssh_key_name", ssh_key_name)
pulumi.export("setup_instructions", pulumi.Output.concat(
    "Setup Instructions:\n",
    "1. Get SSH private key: pulumi stack output ssh_private_key_content --show-secrets (from bootstrap stack)\n",
    "2. Save to file: ", ssh_key_name, ".pem and set permissions: chmod 400 ", ssh_key_name, ".pem\n",
    "3. SSH to instance: ssh -i ./", ssh_key_name, ".pem ec2-user@", tailscale_instance.public_ip, "\n",
    "4. Run: sudo tailscale up --advertise-routes=10.0.0.0/16 --accept-routes\n",
    "5. Approve subnet routes in Tailscale admin console"
))

# S3 Media exports
pulumi.export("media_bucket_name", s3_resources["bucket"].bucket)
pulumi.export("media_bucket_url", pulumi.Output.concat("https://", s3_resources["bucket"].bucket, ".s3.amazonaws.com"))
