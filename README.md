
# Stock Portfolio Tracker

## Project Overview

The Stock Portfolio Tracker is a web application that allows
users to manage their stock investments, monitor portfolio
performance, and calculate profits and losses.

This project was developed for the Modern Development Tools
course at Concordia University, St. Paul.

## Live Application

https://stock-portfolio-tracker-791118775934.us-central1.run.app

## Project Status

The Minimum Viable Product (MVP) has been developed,
containerized, and successfully deployed to Google Cloud Run.

## Features

- Add and remove stock holdings.
- Update current stock prices.
- Calculate total investment and portfolio value.
- Calculate individual and overall profits and losses.
- Calculate percentage returns.
- Display total portfolio holdings.
- Save portfolio data using localStorage.
- Responsive dashboard with color-coded performance.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Nginx
- Docker
- Docker Compose
- Git and GitHub
- GitHub Actions
- Google Cloud Run
- Jira
- Confluence
- ChatGPT

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/Jetlife105/Stock-Portfolio-Tracker.git
cd Stock-Portfolio-Tracker
```

### Run Locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser.

### Run Using Docker

Make sure Docker Desktop is running.

```bash
docker compose up --build -d
```

Open http://localhost:8080 in your browser.

To stop the container:

```bash
docker compose down
```

## Project Structure

- index.html - Application layout
- style.css - Dashboard styling
- script.js - Application logic and calculations
- Dockerfile - Container image configuration
- docker-compose.yml - Container management
- .dockerignore - Docker build exclusions
- .github/workflows/ci.yml - Automated CI workflow
- README.md - Technical documentation

## Git Development Workflow

The project uses feature branches, descriptive commit
messages, and pull requests to manage development.

Feature branches include:

- feature/portfolio-dashboard
- feature/stock-management
- feature/docker-containerization
- feature/ci-cd
- feature/documentation

## Continuous Integration

GitHub Actions is configured to automatically:

- Validate JavaScript syntax.
- Verify required project files.
- Build the Docker image.
- Start the application container.
- Verify HTTP availability.
- Verify application content.
- Clean up test containers.

## Cloud Deployment

The application is deployed to Google Cloud Run using
a Docker container with Nginx.

Deployment configuration:

- Region: us-central1
- Container port: 80
- Minimum instances: 0
- Maximum instances: 2
- Memory: 512 MiB
- CPU: 1

The application was manually deployed using Google Cloud
Shell and Cloud Build.

## AI Tool Usage

ChatGPT was used throughout development to assist with:

- Application planning and feature development.
- Portfolio calculations and input validation.
- Debugging and troubleshooting.
- Docker configuration.
- Google Cloud deployment.
- Resolving IAM permission errors.
- Technical documentation.

AI-generated suggestions were incorporated into the project
through feature branches and pull requests.

## Agile Project Management

Jira was used to organize epics, user stories, and sprint
planning. Confluence was used for project planning and
documentation.

## Current Limitations

- Stock prices must be entered manually.
- Portfolio data is stored locally in the browser.
- No user authentication or centralized database.
- Cloud deployment is currently manual.
- Automated tests verify syntax and availability rather
  than all application functionality.

## Future Improvements

- Live stock market API integration.
- Historical portfolio performance charts.
- User authentication.
- Database integration.
- Automated cloud deployment.
- Expanded automated testing.

## Author

Trevis Tonan
Concordia University, St. Paul
Computer Science
