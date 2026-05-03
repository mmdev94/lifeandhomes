# StartAPI

A Django REST API starter project with session-based authentication following OWASP security recommendations.

## Quick Start

This project uses [Taskfile](https://taskfile.dev/) for task management. Install it first, then run:

```bash
# Start the development server
task run

# Run database migrations
task migrate:up

# Generate API schema
task schema
```

## Project Structure

- `/users` - Custom user management with session authentication
- `/posts` - Example app demonstrating CRUD operations and permissions
- `/utils` - Shared utilities (common models, permissions)

## Key Libraries

- **Django REST Framework** - API framework
- **dj-rest-auth + django-allauth** - Authentication & user management
- **drf-spectacular** - OpenAPI schema generation
- **django-cors-headers** - CORS handling for frontend integration
- **pytest + pytest-django** - Testing framework
- **django-sqids** - URL-safe ID encoding

## Authentication Flow

This project uses **session-based authentication** with CSRF protection:

### Client Login Process

1. **Get CSRF Token**:
   ```javascript
   GET /api/v1/csrf/
   // Returns csrftoken cookie
   ```

2. **Login with CSRF Token**:
   ```javascript
   POST /api/v1/auth/login/
   Headers: {
     'X-CSRFToken': 'csrf_token_from_cookie',
     'Content-Type': 'application/json'
   }
   Body: {
     "email": "user@example.com",
     "password": "password"
   }
   // Returns sessionid cookie for subsequent requests
   ```

3. **Authenticated Requests**:
   ```javascript
   // Include sessionid cookie in all subsequent requests
   GET /api/v1/users/
   // Cookie: sessionid=session_value
   ```

### Why Sessions Over JWT?

Following OWASP recommendations:
- **Sessions** for stateful web applications (stored in secure HTTP-only cookies)
- **JWT** reserved for stateless service-to-service communication

## Development

```bash
# Create migrations
task migrate:make

# Run tests
poetry run pytest

# Start AI assistant
task ai
```

## DevOps

This project follows DevOps best practices with automated deployment pipelines and infrastructure as code.

### Two-Pipeline Architecture

We use separate pipelines for infrastructure and application deployments:

**1. Infrastructure Pipeline** (`.github/workflows/infrastructure.yml`)
- **Purpose**: Manages AWS infrastructure (VPC, ECS, RDS, etc.) using Pulumi
- **Triggers**: 
  - On push to `main` branch when files in `infra/` directory change
  - On pull requests that modify `infra/` files
- **Actions**: 
  - PR: Shows infrastructure preview (what will change)
  - Main: Deploys infrastructure changes automatically

**2. Application Pipeline** (`.github/workflows/deploy.yml`)
- **Purpose**: Builds and deploys application code to existing infrastructure
- **Triggers**: On push to `main` branch (excluding `infra/` changes)
- **Actions**: Builds Docker image, pushes to ECR, updates ECS service

### Workflow Examples

- **Environment variable change**: Modify `infra/__main__.py` → Create PR → Review infrastructure preview → Merge → Auto-deploy infrastructure
- **Code change**: Modify application code → Push to main → Auto-deploy application
- **Both changes**: Two separate automated pipelines handle each concern independently

### Setup

This project uses infrastructure-as-code for complete automation of AWS resources and CI/CD setup.

#### Step 1: Bootstrap Infrastructure (One-time setup)

**Prerequisites:**
- AWS credentials configured locally (AWS CLI or environment variables)
- Pulumi Cloud account (free at [app.pulumi.com](https://app.pulumi.com))

**Run the bootstrap setup:**

```bash
# Run the complete bootstrap setup
task bootstrap:setup
```

This command will:
1. Install bootstrap dependencies
2. Login to Pulumi (you'll be prompted if not logged in)
3. Initialize the Pulumi stack
4. Prompt you for GitHub organization and repository name
5. Deploy the AWS infrastructure for CI/CD

**Manual setup (if you prefer step-by-step):**

```bash
# Install bootstrap dependencies
poetry install --only=bootstrap

# Go to bootstrap directory
cd infra-bootstrap

# Login to Pulumi
poetry run pulumi login

# Initialize the stack
poetry run pulumi stack init dev

# Configure the stack
poetry run pulumi config set github-org YOUR_GITHUB_USERNAME
poetry run pulumi config set github-repo YOUR_REPO_NAME
poetry run pulumi config set aws:region us-east-1

# Deploy the bootstrap infrastructure
poetry run pulumi up
```

#### Step 2: Configure GitHub Repository

After bootstrap completes:

1. **Copy the AWS Role ARN** from the bootstrap output:
   ```bash
   cd infra-bootstrap
   poetry run pulumi stack output github_actions_role_arn
   ```

2. **Add Repository Secrets**: Go to Settings → Secrets and variables → Actions, add:
   ```
   AWS_ROLE_ARN=<arn_from_step_1>
   PULUMI_ACCESS_TOKEN=<your_pulumi_access_token>
   ```

3. **GitHub Actions are ready**: The workflow files are already in `.github/workflows/`

#### Step 4: Configure Main Infrastructure

```bash
# Set up main infrastructure stack
cd ../infra
pulumi config set --secret db-password your_secure_password
pulumi config set --secret django-secret your_django_secret_key

# Deploy main infrastructure
pulumi up
```

#### Step 5: Set Up Pulumi Cloud

1. Create account at [Pulumi Cloud](https://app.pulumi.com)
2. Generate access token in Pulumi Console
3. Add `PULUMI_ACCESS_TOKEN` to GitHub secrets

#### Benefits of This Approach

✅ **Fully automated**: No manual AWS console work  
✅ **Version controlled**: All infrastructure is in code  
✅ **Reproducible**: Can recreate in different AWS accounts  
✅ **Secure**: Secrets managed by Pulumi  
✅ **Auditable**: All changes tracked in git  

#### Infrastructure Stacks

1. **Bootstrap stack** (`infra-bootstrap/`): Creates IAM roles and OIDC provider for CI/CD
2. **Main infrastructure stack** (`infra/`): Creates application infrastructure (VPC, ECS, RDS, etc.)
3. **Application deployment**: Uses the role created by bootstrap stack

This setup ensures secure, automated deployments following DevOps best practices with complete infrastructure-as-code and proper separation of concerns.

## Database Access via Tailscale

This project includes infrastructure for secure database access from your local development environment using Tailscale.

### Initial Setup (One-time)

When you first run the bootstrap stack, it creates an SSH key pair for accessing the Tailscale subnet router:

1. **Deploy the bootstrap stack** (if not already done):
   ```bash
   task bootstrap:setup
   ```

2. **Extract the SSH private key**:
   ```bash
   cd repo-bootstrap
   poetry run pulumi stack output ssh_private_key_content --show-secrets > lifeandhomes-dev-key.pem
   ```

3. **Set secure permissions**:
   ```bash
   chmod 400 lifeandhomes-dev-key.pem
   ```

4. **Verify the key is valid**:
   ```bash
   ssh-keygen -l -f lifeandhomes-dev-key.pem
   ```
   This should show the key fingerprint and type (RSA 4096).

5. **Move to secure location** (recommended):
   ```bash
   mv lifeandhomes-dev-key.pem ~/.ssh/
   ```

### Using Database Access

After the main infrastructure is deployed, you'll have:

- **Tailscale subnet router**: EC2 instance that routes your Tailnet traffic to the VPC
- **Database access**: PostgreSQL database accessible via Tailscale CGNAT range
- **Secure connection**: Database remains in private subnets, only accessible via VPC or Tailscale

### Connecting to the Database

1. **Get connection details**:
   ```bash
   cd infra
   poetry run pulumi stack output database_connection_via_tailscale --show-secrets
   poetry run pulumi stack output tailscale_public_ip
   ```

2. **SSH to Tailscale instance**:
   ```bash
   ssh -i ~/.ssh/lifeandhomes-dev-key.pem ec2-user@<tailscale_public_ip>
   ```

3. **Set up Tailscale on the instance**:
   ```bash
   sudo tailscale up --advertise-routes=10.0.0.0/16 --accept-routes
   ```

4. **Approve subnet routes** in your [Tailscale admin console](https://login.tailscale.com/admin/machines)

5. **Connect from your local machine** using any PostgreSQL client with the connection string from step 1

This setup allows secure database access from any device on your Tailnet without exposing the database to the public internet.

## API Documentation

Start the server and visit `/api/schema/` for interactive API documentation.
