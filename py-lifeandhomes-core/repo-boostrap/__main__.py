import pulumi
import pulumi_aws as aws
import pulumi_tls as tls
import json

# Configuration
config = pulumi.Config()
github_org = config.require("github-org")
github_repo = config.require("github-repo")
subdomain = config.require("subdomain")

# SSH key configuration for Tailscale instance
ssh_key_name = config.get("ssh_key_name", "lifeandhomes-dev-key")

# Generate SSH key pair (Pulumi will handle if it already exists)
ssh_key = tls.PrivateKey(f"{ssh_key_name}-private-key",
    algorithm="RSA",
    rsa_bits=4096,
    opts=pulumi.ResourceOptions(protect=True)  # Resource protection
)

aws_key_pair = aws.ec2.KeyPair(f"{ssh_key_name}-keypair",
    key_name=ssh_key_name,
    public_key=ssh_key.public_key_openssh,
    opts=pulumi.ResourceOptions(protect=True),  # Resource protection
    tags={
        "Name": ssh_key_name,
        "Purpose": "Tailscale Development Access"
    }
)

# Get current AWS account info
current = aws.get_caller_identity()

# Reference existing GitHub OIDC provider (don't manage it with Pulumi)
# This prevents pulumi destroy from deleting shared infrastructure
github_oidc_provider_arn = f"arn:aws:iam::{current.account_id}:oidc-provider/token.actions.githubusercontent.com"

# Create IAM role for GitHub Actions
github_actions_role = aws.iam.Role("github-actions-role",
    assume_role_policy=json.dumps({
        "Version": "2012-10-17",
        "Statement": [
            {
                "Effect": "Allow",
                "Principal": {
                    "Federated": github_oidc_provider_arn
                },
                "Action": "sts:AssumeRoleWithWebIdentity",
                "Condition": {
                    "StringEquals": {
                        "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
                    },
                    "StringLike": {
                        "token.actions.githubusercontent.com:sub": f"repo:{github_org}/{github_repo}:*"
                    }
                }
            }
        ]
    }))

# Attach necessary policies to the role
aws.iam.RolePolicyAttachment("github-actions-ecr-policy",
    role=github_actions_role.name,
    policy_arn="arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryFullAccess")

aws.iam.RolePolicyAttachment("github-actions-ecs-policy",
    role=github_actions_role.name,
    policy_arn="arn:aws:iam::aws:policy/AmazonECS_FullAccess")

aws.iam.RolePolicyAttachment("github-actions-ec2-policy",
    role=github_actions_role.name,
    policy_arn="arn:aws:iam::aws:policy/AmazonEC2FullAccess")

aws.iam.RolePolicyAttachment("github-actions-rds-policy",
    role=github_actions_role.name,
    policy_arn="arn:aws:iam::aws:policy/AmazonRDSFullAccess")

# Custom policy for additional permissions
custom_policy = aws.iam.Policy("github-actions-custom-policy",
    policy=json.dumps({
        "Version": "2012-10-17",
        "Statement": [
            {
                "Effect": "Allow",
                "Action": [
                    "iam:PassRole",
                    "iam:CreateRole",
                    "iam:AttachRolePolicy",
                    "iam:DetachRolePolicy",
                    "iam:DeleteRole",
                    "iam:GetRole",
                    "iam:ListRolePolicies",
                    "iam:ListAttachedRolePolicies",
                    "logs:*",
                    "elasticloadbalancing:*",
                    "application-autoscaling:*",
                    # ACM permissions for SSL certificates
                    "acm:RequestCertificate",
                    "acm:DescribeCertificate",
                    "acm:ListCertificates",
                    "acm:DeleteCertificate",
                    "acm:AddTagsToCertificate",
                    "acm:RemoveTagsFromCertificate",
                    "acm:ListTagsForCertificate",
                    # Route53 permissions for certificate validation
                    "route53:GetChange",
                    "route53:ChangeResourceRecordSets",
                    "route53:ListResourceRecordSets",
                    "route53:GetHostedZone",
                    "route53:ListHostedZones",
                    # ElastiCache permissions for Redis
                    "elasticache:*",
                    # S3 permissions for media bucket
                    "s3:CreateBucket",
                    "s3:DeleteBucket",
                    "s3:PutBucketPolicy",
                    "s3:GetBucketPolicy",
                    "s3:DeleteBucketPolicy",
                    "s3:PutBucketCors",
                    "s3:GetBucketCors",
                    "s3:PutBucketAcl",
                    "s3:GetBucketAcl",
                    "s3:ListBucket",
                    "s3:GetBucketLocation",
                    "s3:ListAllMyBuckets",
                    "s3:PutBucketTagging",
                    "s3:GetBucketTagging",
                    # Additional IAM permissions for S3 policy management
                    "iam:CreatePolicy",
                    "iam:DeletePolicy",
                    "iam:GetPolicy",
                    "iam:GetPolicyVersion",
                    "iam:ListPolicyVersions",
                    "iam:CreatePolicyVersion",
                    "iam:DeletePolicyVersion",
                    "iam:PutRolePolicy",
                    "iam:GetRolePolicy",
                    "iam:DeleteRolePolicy"
                ],
                "Resource": "*"
            }
        ]
    }))

aws.iam.RolePolicyAttachment("github-actions-custom-policy-attachment",
    role=github_actions_role.name,
    policy_arn=custom_policy.arn)

# Create Route53 hosted zone for the subdomain
hosted_zone = aws.route53.Zone("hosted-zone",
    name=subdomain,
    comment=f"Hosted zone for {subdomain}")

# Export the GitHub Actions role ARN for use by other stacks
pulumi.export("github_actions_role_arn", github_actions_role.arn)
# Export the hosted zone details
pulumi.export("hosted_zone_id", hosted_zone.zone_id)
pulumi.export("name_servers", hosted_zone.name_servers)
pulumi.export("subdomain", subdomain)

# SSH key exports
pulumi.export("ssh_key_name", ssh_key_name)
pulumi.export("ssh_private_key_content", ssh_key.private_key_pem)
pulumi.export("ssh_public_key", ssh_key.public_key_openssh)
