# Playwright Cucumber Automation

This project is designed for test automation using Playwright and Cucumber.js. It provides a structured approach to writing and executing automated tests for web applications.

## Project Structure

```
playwright-cucumber-automation
├── features
│   ├── step_definitions
│   │   └── steps.js
│   └── scenarios.feature
├── global-setup
│   ├── hooks.js
│   └── config.js
├── reports
│   └── cucumber-report.json
├── cucumber.js
├── playwright.config.js
├── package.json
├── Jenkinsfile
└── README.md
```

## Features

- **Gherkin Syntax**: The scenarios are defined using Gherkin syntax in the `features/scenarios.feature` file, making it easy to understand and collaborate with non-technical stakeholders.
- **Step Definitions**: The `features/step_definitions/steps.js` file contains the implementation of the steps defined in the scenarios, utilizing Playwright for browser automation.
- **Global Setup Hooks**: The `global-setup/hooks.js` file includes hooks for setting up and tearing down the test environment before and after all tests.
- **Reporting**: Test results are stored in `reports/cucumber-report.json` for easy access and analysis.

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd playwright-cucumber-automation
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Run Tests**: 
   To execute the tests, use the following command:
   ```
   npx cucumber-js
   ```

## Running Tests in Jenkins

This project includes a `Jenkinsfile` that configures Jenkins to run the tests nightly at 1:30 AM. Ensure that Jenkins is set up to execute this pipeline.

## Contributing

Feel free to submit issues or pull requests to improve the project. Contributions are welcome!

## License

This project is licensed under the MIT License.