# ECR Node.js CI/CD Project

## Technologies
- Node.js
- Express
- Docker
- GitHub Actions
- AWS ECR
- AWS EC2
- AWS IAM OIDC

## Deployment Flow
GitHub → GitHub Actions → Docker → Amazon ECR → Amazon EC2

## Ports
- Application: 3000
- EC2 HTTP: 80

## Deployment
Push code to the main branch to start the CI/CD pipeline.