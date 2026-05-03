import pulumi_aws as aws

def add_redis(vpc):
    """
    Creates a Redis ElastiCache cluster for Django caching and sessions.
    
    This function sets up:
    - Redis security group allowing Redis traffic (port 6379) from within VPC
    - Redis subnet group using private subnets for isolation
    - ElastiCache Redis replication group with encryption at rest
    - Single node cluster suitable for development
    
    Args:
        vpc: The VPC where Redis will be deployed
        
    Returns:
        aws.elasticache.ReplicationGroup: The created Redis cluster instance
    """
    
    # Redis security group - only allows Redis traffic from within VPC
    redis_security_group = aws.ec2.SecurityGroup("redis-sg",
        vpc_id=vpc.vpc_id,
        description="Security group for Redis cluster",
        ingress=[aws.ec2.SecurityGroupIngressArgs(
            description="Redis access from VPC",
            from_port=6379,
            to_port=6379,
            protocol="tcp",
            cidr_blocks=["10.0.0.0/16"]  # Only allow VPC traffic
        )],
        egress=[aws.ec2.SecurityGroupEgressArgs(
            description="All outbound traffic",
            from_port=0,
            to_port=0,
            protocol="-1",
            cidr_blocks=["0.0.0.0/0"]
        )],
        tags={"Name": "redis-security-group"})

    # Redis subnet group - uses private subnets for cache isolation
    redis_subnet_group = aws.elasticache.SubnetGroup("redis-subnet-group",
        description="Subnet group for Redis cluster",
        subnet_ids=vpc.private_subnet_ids,
        tags={"Name": "redis-subnet-group"})

    # Redis cluster - isolated in private subnets with restricted access
    # Note: awsx doesn't provide ElastiCache abstractions, so using aws directly
    redis_cluster = aws.elasticache.ReplicationGroup("redis-cluster",
        description="Redis cluster for Django caching and sessions",
        replication_group_id="lifeandhomes-redis",
        node_type="cache.t3.micro",  # Small instance size suitable for development
        port=6379,
        parameter_group_name="default.redis7",
        num_cache_clusters=1,  # Single node for development
        engine_version="7.0",
        subnet_group_name=redis_subnet_group.name,
        security_group_ids=[redis_security_group.id],
        at_rest_encryption_enabled=True,
        transit_encryption_enabled=False,  # Disabled for simplicity in development
        automatic_failover_enabled=False,  # Single node, no failover needed
        multi_az_enabled=False,  # Single AZ for development
        tags={"Name": "lifeandhomes-redis-cluster"})

    return redis_cluster
