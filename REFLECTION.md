
# Final Project Reflection

**Student:** Trevis Tonan  
**Course:** Modern Development Tools  
**University:** Concordia University, St. Paul  
**Project:** Stock Portfolio Tracker  

## 1. Project Overview

For my final project, I developed a Stock Portfolio Tracker that allows users to manage their investments, calculate profits and losses, view portfolio allocation, search for stocks, access company information, and track historical portfolio values.

I chose this project because of my personal interest in investing and computer science. It allowed me to combine both interests while applying the software development tools and practices I learned throughout this course.

## 2. Agile Development Process

I organized my project into three sprints using Jira and Confluence. This helped me break down a larger project into smaller, manageable tasks.

### Sprint 1: Minimum Viable Product

During the first sprint, I focused on developing the core functionality of the application.

My accomplishments included:

- Creating the portfolio dashboard.
- Implementing stock management functionality.
- Developing investment and return calculations.
- Implementing LocalStorage persistence.
- Containerizing the application using Docker.
- Deploying the application to Google Cloud Run.

This sprint established a working foundation that I could build upon throughout the remaining sprints.

### Sprint 2: Testing and Automation

During the second sprint, I focused on improving application reliability and automating the development process.

My accomplishments included:

- Implementing automated tests using Vitest.
- Configuring GitHub Actions.
- Creating a continuous integration pipeline.
- Implementing automated Docker container verification.
- Configuring continuous deployment to Google Cloud Run.
- Implementing secure authentication through Workload Identity Federation.

This sprint taught me how automated testing and deployment can improve software reliability while reducing repetitive manual work.

### Sprint 3: Feature Expansion and Finalization

During the final sprint, I expanded the application beyond its original minimum viable product.

My accomplishments included:

- Implementing an interactive portfolio allocation chart.
- Adding stock search and autocomplete.
- Creating a built-in directory of 50 stocks and ETFs.
- Implementing company information profiles.
- Developing historical portfolio performance tracking.
- Expanding the automated test suite to 34 tests.
- Improving the dashboard design and mobile responsiveness.
- Finalizing project documentation.

The final sprint allowed me to improve both the functionality and usability of the application.

## 3. Technical Challenges

### Docker and Containerization

One challenge I encountered was configuring Docker and ensuring that the application could run consistently inside a container.

I learned how Dockerfiles, Docker Compose, and Nginx work together to create a consistent application environment.

### Continuous Integration

During the development of my CI pipeline, I encountered an issue where the automated container verification attempted to access the application before the container was ready.

Troubleshooting this issue helped me understand the importance of application readiness and reliable smoke testing.

### Google Cloud Authentication

Configuring automated deployment to Google Cloud Run required understanding service accounts, IAM permissions, Artifact Registry, and Workload Identity Federation.

I encountered permission-related challenges that required me to review and adjust the cloud configuration.

This helped me develop a better understanding of cloud security and automated deployment.

### Historical Performance Integration

While implementing historical portfolio performance, I accidentally replaced existing JavaScript functionality instead of integrating the new code with the original application.

This caused automated tests to fail because important functions were missing.

I resolved the issue by restoring the existing functionality and integrating historical snapshot recording into the portfolio-saving process.

This experience demonstrated the importance of version control, feature branches, and regression testing.

## 4. Automated Testing

Automated testing was one of the most valuable aspects of this project.

The final test suite contains 34 tests covering portfolio management, investment calculations, input validation, data persistence, stock search, company information, and historical performance.

Testing helped me identify problems when introducing new features and verify that existing functionality continued to work.

I learned that automated testing is not simply a final development step. It should be incorporated throughout the software development lifecycle.

## 5. Continuous Integration and Deployment

GitHub Actions allowed me to automate the testing, building, and deployment of my application.

When changes are submitted, the pipeline verifies the application through automated tests and Docker container checks.

Successful changes to the main branch can then be deployed automatically to Google Cloud Run.

This process reduced the need for manual deployments and helped me understand how professional development teams maintain reliable software delivery pipelines.

## 6. Version Control and Collaboration Practices

Throughout the project, I used GitHub feature branches to separate development tasks.

Each major feature was developed independently before being merged into the main branch through a pull request.

This approach helped me organize my work, identify problems, and reduce the risk of introducing incomplete functionality into the deployed application.

I also learned the importance of descriptive commit messages and maintaining clear project documentation.

## 7. What Went Well

Several aspects of the project were successful:

- Developing a functional application based on my interests.
- Organizing development through Agile sprints.
- Implementing automated testing and deployment.
- Expanding the application beyond its original MVP.
- Maintaining separate feature branches.
- Creating a responsive and professional user interface.
- Troubleshooting technical problems throughout development.

## 8. Areas for Improvement

Although the application meets its core objectives, several areas could be improved in future development.

I would like to integrate a real-time stock market API so users would not need to manually enter current stock prices.

I would also implement user authentication and a cloud database so users could access their portfolios across multiple devices.

Additional improvements could include dividend tracking, transaction history, portfolio benchmarking, and more advanced investment analytics.

The current historical performance feature records changes in portfolio value locally. These changes can reflect additions and removals of holdings as well as price changes, so they do not represent a complete investment return calculation.

From a development perspective, I would also introduce more comprehensive browser-based testing and begin planning test cases earlier in the development process.

## 9. Key Lessons Learned

This project helped me develop practical skills in:

- Agile project management.
- Git and GitHub version control.
- Feature branch development.
- Automated software testing.
- Docker containerization.
- Continuous integration.
- Continuous deployment.
- Google Cloud infrastructure.
- Cloud authentication and security.
- Technical documentation.
- Responsive web development.
- Software troubleshooting.

One of the most important lessons I learned was that software development involves much more than writing code. Planning, testing, documentation, deployment, and maintenance are equally important parts of delivering a reliable application.

## 10. Conclusion

Overall, the Stock Portfolio Tracker was a valuable learning experience that allowed me to apply the concepts covered throughout the Modern Development Tools course.

I started with a basic portfolio management application and expanded it into a more complete investment dashboard supported by automated testing, containerization, and cloud deployment.

The challenges I encountered helped me become more comfortable troubleshooting problems independently and understanding how different development tools work together.

I believe the skills I developed throughout this project will be useful in future computer science courses, personal projects, and professional software development opportunities.
