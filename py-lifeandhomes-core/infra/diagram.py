"""
AWS Infrastructure Diagram Generator
Creates a visual representation of the Life and Homes AWS infrastructure
"""

from diagrams import Diagram, Cluster, Edge
from diagrams.aws.compute import ECS, ECR
from diagrams.aws.database import RDS, ElasticacheForRedis
from diagrams.aws.network import VPC, PublicSubnet, PrivateSubnet, InternetGateway, ALB, Route53
from diagrams.aws.security import ACM, IAMRole
from diagrams.aws.general import Users
from diagrams.onprem.client import Client
from diagrams.aws.devtools import Codebuild
from diagrams.onprem.vcs import Github

def create_infrastructure_diagram():
    """
    Creates a comprehensive diagram of the AWS infrastructure
    showing the complete flow from users to backend services
    """
    
    with Diagram("Life and Homes AWS Infrastructure", 
                 filename="lifeandhomes_aws_infrastructure", 
                 show=False, 
                 direction="TB"):
        
        # External users and services
        users = Users("Users")
        frontend = Client("Frontend App\n(CORS enabled)")
        
        # CI/CD Pipeline
        with Cluster("CI/CD Pipeline"):
            github = Github("GitHub Actions")
            github_role = IAMRole("GitHub Actions\nIAM Role")
            
        # DNS and SSL
        route53 = Route53("Route53\n(Hosted Zone)")
        ssl_cert = ACM("SSL Certificate\n(DNS Validated)")
        
        with Cluster("VPC (10.0.0.0/16)"):
            
            # Internet Gateway
            igw = InternetGateway("Internet Gateway")
            
            with Cluster("Public Subnets (2 AZs)"):
                # Load Balancer with security details
                alb = ALB("Application Load Balancer\nHTTPS:443 → HTTP:8000\nHTTP:80 → HTTPS:443\n(SSL Termination)")
                
                # ECS Service in public subnets with security group details
                ecs_service = ECS("ECS Fargate Service\n(Django App)\nCPU: 512, Memory: 1024MB\nPort 8000\nSG: Only ALB traffic")
            
            with Cluster("Private Subnets (2 AZs)"):
                # Database with connection details
                postgres = RDS("PostgreSQL 16.4\n(db.t3.micro)\nDatabase: lifeandhomes\nPort: 5432\nSG: VPC only")
                
                # Redis Cache with configuration
                redis = ElasticacheForRedis("Redis 7.0\n(cache.t3.micro)\nPort: 6379\nEncryption at rest\nSG: VPC only")
        
        # ECR Repository (outside VPC)
        ecr = ECR("ECR Repository\n(Docker Images)\nPlatform: linux/amd64")
        
        # Define connections with detailed labels
        users >> Edge(label="HTTPS requests\n(subdomain)") >> route53
        frontend >> Edge(label="API calls\n(CORS origins)") >> route53
        
        route53 >> Edge(label="DNS resolution\nA record → ALB") >> alb
        ssl_cert >> Edge(label="TLS 1.2\ncertificate") >> alb
        
        # CI/CD flow
        github >> Edge(label="OIDC auth") >> github_role
        github_role >> Edge(label="Deploy\ncontainer") >> ecr
        
        igw >> Edge(label="Internet traffic") >> alb
        alb >> Edge(label="HTTP:8000\nHealth check: /health-check/\nTarget group") >> ecs_service
        
        ecs_service >> Edge(label="PostgreSQL:5432\nDATABASE_URL\nApp data") >> postgres
        ecs_service >> Edge(label="Redis:6379\nREDIS_URL\nCache & sessions") >> redis
        
        ecr >> Edge(label="Docker image pull\nFargate deployment") >> ecs_service

def create_security_diagram():
    """
    Creates a focused diagram showing security groups and network isolation
    """
    
    with Diagram("Life and Homes Security Architecture", 
                 filename="lifeandhomes_security_architecture", 
                 show=False, 
                 direction="TB"):
        
        internet = Users("Internet")
        
        with Cluster("VPC Security Groups"):
            
            with Cluster("ALB Security Group"):
                alb_sg = ALB("ALB\nInbound: 80, 443 (0.0.0.0/0)\nOutbound: All")
            
            with Cluster("ECS Security Group"):
                ecs_sg = ECS("ECS Tasks\nInbound: 8000 (VPC only)\nOutbound: All")
            
            with Cluster("Database Security Group"):
                db_sg = RDS("PostgreSQL\nInbound: 5432 (VPC only)\nOutbound: All")
            
            with Cluster("Redis Security Group"):
                redis_sg = ElasticacheForRedis("Redis\nInbound: 6379 (VPC only)\nOutbound: All")
        
        # Security flow
        internet >> Edge(label="HTTPS/HTTP\nPublic access") >> alb_sg
        alb_sg >> Edge(label="HTTP:8000\nVPC internal") >> ecs_sg
        ecs_sg >> Edge(label="PostgreSQL:5432\nVPC internal") >> db_sg
        ecs_sg >> Edge(label="Redis:6379\nVPC internal") >> redis_sg

def create_deployment_flow_diagram():
    """
    Creates a diagram showing the deployment and data flow
    """
    
    with Diagram("Life and Homes Deployment Flow", 
                 filename="lifeandhomes_deployment_flow", 
                 show=False, 
                 direction="LR"):
        
        with Cluster("Development"):
            dev = Github("Developer\nPush to main")
        
        with Cluster("CI/CD"):
            actions = Codebuild("GitHub Actions\nBuild & Deploy")
            role = IAMRole("OIDC Role\nAssumeRole")
        
        with Cluster("AWS Services"):
            ecr_repo = ECR("ECR\nDocker Registry")
            ecs_cluster = ECS("ECS Fargate\nContainer Runtime")
            
        with Cluster("Data Layer"):
            db = RDS("PostgreSQL\nPersistent Data")
            cache = ElasticacheForRedis("Redis\nCache & Sessions")
        
        # Deployment flow
        dev >> Edge(label="git push") >> actions
        actions >> Edge(label="OIDC auth") >> role
        role >> Edge(label="docker build\n& push") >> ecr_repo
        ecr_repo >> Edge(label="image pull") >> ecs_cluster
        
        # Runtime connections
        ecs_cluster >> Edge(label="read/write") >> db
        ecs_cluster >> Edge(label="cache ops") >> cache

if __name__ == "__main__":
    print("Creating infrastructure diagrams...")
    
    create_infrastructure_diagram()
    print("✓ Main infrastructure diagram created: lifeandhomes_aws_infrastructure.png")
    
    create_security_diagram()
    print("✓ Security architecture diagram created: lifeandhomes_security_architecture.png")
    
    create_deployment_flow_diagram()
    print("✓ Deployment flow diagram created: lifeandhomes_deployment_flow.png")
    
    print("\nAll diagrams created successfully!")
