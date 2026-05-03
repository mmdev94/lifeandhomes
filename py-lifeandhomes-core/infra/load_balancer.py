import pulumi_aws as aws
import pulumi_awsx as awsx

def add_alb(vpc, target_group, cert_validation):
    """
    Creates an Application Load Balancer with HTTPS support and health checks.
    
    This function sets up:
    - ALB security group allowing HTTP (80) and HTTPS (443) traffic from internet
    - Application Load Balancer deployed across public subnets
    - HTTPS listener (443) with SSL certificate, forwarding to custom target group
    - HTTP listener (80) that redirects all traffic to HTTPS
    
    Args:
        vpc: The VPC where the load balancer will be deployed
        target_group: Custom target group with health check configuration
        cert_validation: Validated SSL certificate for HTTPS
        
    Returns:
        aws.lb.LoadBalancer: The created load balancer instance
    """
    
    # Security group for ALB - allows public HTTP/HTTPS access
    alb_sg = aws.ec2.SecurityGroup("alb-sg",
        vpc_id=vpc.vpc_id,
        ingress=[
            aws.ec2.SecurityGroupIngressArgs(
                from_port=80, to_port=80, protocol="tcp", cidr_blocks=["0.0.0.0/0"]
            ),
            aws.ec2.SecurityGroupIngressArgs(
                from_port=443, to_port=443, protocol="tcp", cidr_blocks=["0.0.0.0/0"]
            )
        ],
        egress=[aws.ec2.SecurityGroupEgressArgs(
            from_port=0, to_port=0, protocol="-1", cidr_blocks=["0.0.0.0/0"]
        )])

    # Application Load Balancer
    lb = aws.lb.LoadBalancer("lb",
        load_balancer_type="application",
        subnets=vpc.public_subnet_ids,
        security_groups=[alb_sg.id])

    # HTTPS listener - serves traffic with SSL certificate
    https_listener = aws.lb.Listener("https-listener",
        load_balancer_arn=lb.arn,
        port="443",
        protocol="HTTPS",
        ssl_policy="ELBSecurityPolicy-TLS-1-2-2017-01",
        certificate_arn=cert_validation.certificate_arn,
        default_actions=[aws.lb.ListenerDefaultActionArgs(
            type="forward",
            target_group_arn=target_group.arn
        )])

    # HTTP listener - redirects all HTTP traffic to HTTPS
    http_listener = aws.lb.Listener("http-redirect",
        load_balancer_arn=lb.arn,
        port="80",
        protocol="HTTP",
        default_actions=[aws.lb.ListenerDefaultActionArgs(
            type="redirect",
            redirect=aws.lb.ListenerDefaultActionRedirectArgs(
                port="443", protocol="HTTPS", status_code="HTTP_301"
            )
        )])

    return lb
