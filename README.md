
# Stock Portfolio Tracker

## Project Overview

Stock Portfolio Tracker is a responsive web application designed to help users manage investments, monitor portfolio value, calculate investment returns, and visualize portfolio performance.

This application was developed as a final project for the Modern Development Tools course at Concordia University, St. Paul.

**Developer:** Trevis Tonan

## Live Application

https://stock-portfolio-tracker-791118775934.us-central1.run.app

## Features

### Portfolio Management
- Add and remove stock holdings.
- Update current stock prices.
- Support fractional shares.
- Calculate total investment and current market value.
- Calculate profit, loss, and percentage returns.

### Portfolio Analytics
- Interactive portfolio allocation doughnut chart.
- Historical portfolio value line chart.
- Automatic historical snapshot recording.
- Historical value and percentage change calculations.
- Clear historical data without removing holdings.

### Stock Research
- Search by ticker symbol or company name.
- Stock search autocomplete.
- Built-in directory of 50 stocks and ETFs.
- Company descriptions, sectors, industries, and exchanges.

### User Experience
- Professional dark-themed dashboard.
- Responsive desktop, tablet, and mobile layouts.
- Accessible navigation and form inputs.
- Browser-based data persistence.
- Color-coded profits and losses.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Chart.js | Portfolio visualizations |
| LocalStorage | Persistent browser storage |
| Vitest | Automated testing |
| jsdom | Browser environment testing |
| Docker | Application containerization |
| Nginx | Web server |
| GitHub Actions | CI/CD automation |
| Google Cloud Run | Cloud deployment |
| Google Artifact Registry | Container image storage |
| Jira | Agile project management |
| Confluence | Project documentation |
| GitHub | Version control |

## Project Structure

    Stock-Portfolio-Tracker/
    ├── .github/
    │   └── workflows/
    │       └── ci.yml
    ├── tests/
    │   └── portfolio.test.js
    ├── index.html
    ├── style.css
    ├── script.js
    ├── Dockerfile
    ├── docker-compose.yml
    ├── .dockerignore
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── REFLECTION.md

## Getting Started

### Prerequisites

- Git
- Node.js and npm
- Docker Desktop

### Clone the Repository

    git clone https://github.com/Jetlife105/Stock-Portfolio-Tracker.git

    cd Stock-Portfolio-Tracker

### Run with Docker

    docker compose up --build -d

Open the application at:

    http://localhost:8080

### Stop the Application

    docker compose down

## Automated Testing

Install the required dependencies:

    npm ci

Run the automated test suite:

    npx vitest run

The application includes 34 automated tests covering:

- Adding stock holdings
- Updating stock prices
- Removing holdings
- Portfolio calculations
- Input validation
- LocalStorage persistence
- Stock search and autocomplete
- Company information
- Historical portfolio performance

## CI/CD Pipeline

GitHub Actions automates the testing, building, and deployment process.

The pipeline performs the following operations:

1. Checks out the source code.
2. Configures the Node.js environment.
3. Installs project dependencies.
4. Runs automated tests.
5. Validates JavaScript syntax.
6. Verifies required project files.
7. Builds the Docker image.
8. Runs container smoke tests.
9. Authenticates with Google Cloud.
10. Pushes the container image to Artifact Registry.
11. Deploys successful main branch builds to Cloud Run.
12. Verifies the deployed application.

Deployment occurs only after the required checks pass on the main branch.

Google Cloud authentication uses Workload Identity Federation rather than permanent service account keys.

## Cloud Deployment

- Platform: Google Cloud Run
- Region: us-central1
- Service: stock-portfolio-tracker
- Container server: Nginx
- Deployment method: GitHub Actions

## Agile Project Management

The project was developed using three Agile sprints.

### Sprint 1: Minimum Viable Product

- Created the portfolio management application.
- Implemented investment calculations.
- Added browser-based storage.
- Containerized the application.
- Completed initial cloud deployment.

### Sprint 2: Testing and Automation

- Implemented automated testing.
- Configured continuous integration.
- Implemented continuous deployment.
- Added container verification.
- Configured secure Google Cloud authentication.

### Sprint 3: Feature Expansion and Finalization

- Implemented portfolio allocation charts.
- Added stock ticker search.
- Added company information.
- Implemented historical portfolio performance.
- Expanded automated test coverage.
- Improved dashboard design and responsiveness.
- Finalized project documentation.

## Git Branching Strategy

The project uses feature branches to isolate development work before merging changes into the main branch.

Feature branches include:

- feature/portfolio-dashboard
- feature/automated-testing
- feature/portfolio-allocation
- feature/stock-search
- feature/company-information
- feature/historical-performance
- feature/ui-polish

Pull requests and automated checks help maintain application stability.

## Project Resources

- GitHub Repository:
  https://github.com/Jetlife105/Stock-Portfolio-Tracker

- Live Application:
  https://stock-portfolio-tracker-791118775934.us-central1.run.app

- Jira Project: https://csp-team-kv3uc8bd.atlassian.net/jira/software/projects/SPT/boards/2/backlog?atlOrigin=eyJpIjoiMzI2MmNhNzgxYzNiNGI4ODhmMDdlMTZlOTBlYjExZmUiLCJwIjoiaiJ9
- Confluence Space: https://csp-team-kv3uc8bd.atlassian.net/wiki/x/D4Aj

## Current Limitations

- Stock prices are entered manually.
- Company information uses a built-in reference directory.
- Real-time stock market APIs are not integrated.
- Portfolio data is stored locally in the user's browser.
- Historical performance begins when portfolio snapshots are recorded.
- Historical value changes may include additions and removals of holdings, rather than investment returns alone.

## Future Improvements

- Real-time stock market API integration.
- User authentication.
- Cloud database integration.
- Dividend tracking.
- Portfolio benchmarking.
- Investment transaction history.
- Portfolio data export.
- Advanced risk analysis.

## Conclusion

Stock Portfolio Tracker demonstrates the practical application of modern software development tools, Agile project management, automated testing, containerization, version control, CI/CD pipelines, and cloud deployment.

The project combines an investment management application with a structured software development lifecycle.

## Author

Trevis Tonan

Computer Science

Concordia University, St. Paul
