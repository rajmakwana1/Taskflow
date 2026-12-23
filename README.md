# TaskFlow – Full-Stack Dockerized Application on AWS EC2

TaskFlow is a full-stack task management application built using React, Node.js, Express, and PostgreSQL. The application is containerized using Docker and Docker Compose and deployed on an AWS EC2 instance.

This project demonstrates practical implementation of full-stack development, containerization, cloud deployment, networking, and database management.

## Architecture

```text
                 Internet
                    |
                    |
              AWS EC2 Instance
                    |
               Docker Engine
                    |
              Docker Compose
                    |
          +---------+---------+
          |         |         |
       Frontend  Backend  PostgreSQL
       React +   Node.js   Database
       Nginx     Express
          |         |         |
          +---------+---------+
              Docker Network
```

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| Containerization | Docker, Docker Compose |
| Cloud Platform | AWS EC2 |
| Operating System | Amazon Linux 2023 |
| Version Control | Git, GitHub |
| Web Server | Nginx |

## Project Structure

```text
TaskFlow/
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
│
├── backend/
│   ├── src/
│   └── Dockerfile
│
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

## Key Features

- Full-stack application with React frontend and Node.js backend.
- PostgreSQL database integration.
- Separate Docker containers for frontend, backend, and database.
- Docker Compose for multi-container orchestration.
- Internal Docker networking for service communication.
- Environment variables for application configuration.
- PostgreSQL persistent volume configuration.
- AWS EC2 deployment.
- Application health checks and container log monitoring.

## Deployment on AWS EC2

### 1. Launch EC2 Instance

Create an Amazon Linux 2023 EC2 instance.

Configure Security Group inbound rules:

| Protocol | Port | Purpose |
|---|---|---|
| SSH | 22 | Remote server access |
| HTTP | 80 | Web application access |

### 2. Install Dependencies

```bash
sudo dnf update -y
sudo dnf install git curl -y
sudo dnf install docker -y

sudo systemctl enable --now docker
sudo usermod -aG docker ec2-user
newgrp docker
```

### 3. Install Docker Compose and Buildx

Install the Docker Compose V2 plugin and a compatible Docker Buildx plugin using the official Docker GitHub releases.

Verify:

```bash
docker --version
docker compose version
docker buildx version
```

### 4. Clone Repository

```bash
git clone https://github.com/rajmakwana1/TaskFlow.git

cd TaskFlow
```

### 5. Configure Environment Variables

Create the environment file:

```bash
nano .env
```

Configure the database credentials and application environment variables according to the Docker Compose configuration.

Never commit production secrets to GitHub.

### 6. Build and Start Containers

```bash
docker compose config
docker compose up -d --build
```

### 7. Verify Deployment

```bash
docker compose ps
docker images
docker compose logs -f
```

Access the application:

```text
http://YOUR_EC2_PUBLIC_IP
```

## Useful Docker Commands

```bash
# List running containers
docker ps

# View all containers
docker ps -a

# View Docker images
docker images

# View application logs
docker compose logs -f

# Restart services
docker compose restart

# Stop services
docker compose stop

# Rebuild and deploy
docker compose up -d --build

# Remove containers and networks
docker compose down
```

## Learning Outcomes

Through this project, I gained practical experience in:

- Deploying applications on AWS EC2.
- Understanding Docker images, containers, and volumes.
- Managing multi-container applications using Docker Compose.
- Configuring container networking and service communication.
- Connecting Node.js applications with PostgreSQL.
- Managing Linux servers through SSH.
- Deploying applications from GitHub to cloud infrastructure.
- Monitoring application health and container logs.

## Future Improvements

- Implement CI/CD using GitHub Actions.
- Configure HTTPS using SSL certificates.
- Set up automated database backups.
- Add centralized monitoring and logging.
- Explore Kubernetes deployment.

## Author

**Raj Makwana**

Electronics and Computer Science Engineer | Cloud & DevOps Enthusiast

GitHub: https://github.com/rajmakwana1

---

*Built as a hands-on Cloud and DevOps learning project.*
