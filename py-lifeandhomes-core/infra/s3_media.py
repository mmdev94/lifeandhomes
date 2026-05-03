import pulumi
import pulumi_aws as aws
import json


def add_s3_media(subdomain, frontend_domain):
    """
    Creates S3 bucket and IAM resources for media storage.
    
    This function sets up:
    - S3 bucket for media files with public read access
    - CORS configuration for frontend uploads
    - IAM policy for ECS tasks to access S3 (to be attached to awsx-created role)
    - Bucket policy for public read access to media files
    
    Args:
        subdomain: The backend subdomain (e.g., api.example.com)
        frontend_domain: The frontend domain (e.g., app.example.com)
    
    Returns:
        dict: Contains bucket, s3_policy, and other S3-related resources
    """
    
    # S3 bucket for media files
    media_bucket = aws.s3.Bucket("media-bucket",
        bucket=f"lifeandhomes-media-{subdomain.replace('.', '-')}",
        cors_rules=[
            aws.s3.BucketCorsRuleArgs(
                allowed_headers=["*"],
                allowed_methods=["GET", "PUT", "POST", "DELETE", "HEAD"],
                allowed_origins=[
                    f"https://{subdomain}",
                    f"https://{frontend_domain}",
                    "http://localhost:5173",
                    "http://127.0.0.1:5173"
                ],
                expose_headers=["ETag"],
                max_age_seconds=3000
            )
        ])
    
    # Configure bucket ownership controls to allow ACLs
    bucket_ownership_controls = aws.s3.BucketOwnershipControls("media-bucket-ownership",
        bucket=media_bucket.id,
        rule=aws.s3.BucketOwnershipControlsRuleArgs(
            object_ownership="BucketOwnerPreferred"
        ))
    
    # Set public access block configuration
    bucket_public_access_block = aws.s3.BucketPublicAccessBlock("media-bucket-public-access",
        bucket=media_bucket.id,
        block_public_acls=False,
        block_public_policy=False,
        ignore_public_acls=False,
        restrict_public_buckets=False)
    
    # Apply bucket ACL after ownership controls
    bucket_acl = aws.s3.BucketAclV2("media-bucket-acl",
        bucket=media_bucket.id,
        acl="public-read",
        opts=pulumi.ResourceOptions(depends_on=[bucket_ownership_controls]))

    # S3 bucket policy for public read access
    bucket_policy = aws.s3.BucketPolicy("media-bucket-policy",
        bucket=media_bucket.id,
        policy=pulumi.Output.all(media_bucket.arn).apply(lambda args: json.dumps({
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Sid": "PublicReadGetObject",
                    "Effect": "Allow",
                    "Principal": "*",
                    "Action": "s3:GetObject",
                    "Resource": f"{args[0]}/*"
                }
            ]
        })))

    # IAM policy for S3 access (will be attached to awsx-created task role)
    s3_policy = aws.iam.Policy("s3-access-policy",
        policy=pulumi.Output.all(media_bucket.arn).apply(lambda args: json.dumps({
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Effect": "Allow",
                    "Action": [
                        "s3:GetObject",
                        "s3:PutObject",
                        "s3:DeleteObject",
                        "s3:PutObjectAcl"
                    ],
                    "Resource": f"{args[0]}/*"
                },
                {
                    "Effect": "Allow",
                    "Action": [
                        "s3:ListBucket"
                    ],
                    "Resource": args[0]
                }
            ]
        })))

    return {
        "bucket": media_bucket,
        "bucket_policy": bucket_policy,
        "s3_policy": s3_policy,
        "bucket_ownership_controls": bucket_ownership_controls,
        "bucket_public_access_block": bucket_public_access_block,
        "bucket_acl": bucket_acl
    }
