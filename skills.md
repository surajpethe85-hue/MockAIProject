# Playwright Automation Project – Skills & Guidelines

## 1. Project Overview

- Use Playwright with JavaScript for automation.
- Follow Page Object Model (POM).
- Maintain reusable and maintainable code.
- Use async/await for browser operations.

## 2. Coding Standards

- Write clean, simple and readable JavaScript code.
- Use meaningful variable, class and method names.
- Avoid duplicate code.
- Use proper error handling.
- Do not hardcode test data unnecessarily.

## 3. Locator Guidelines

- Prefer getByRole(), getByLabel(), getByText() and getByTestId().
- Use CSS selectors when necessary.
- Use XPath only as a last option.
- Avoid fragile and dynamic locators.
- Prefer unique and stable locators.

## 4. Page Object Model (POM)

- Create separate page classes for each application module.
- Keep locators and page-specific methods inside their respective page classes.
- Keep common reusable browser actions inside BasePage.
- Test files should call page methods instead of directly interacting with elements.

## 5. Fixtures and Hooks

- Use Playwright fixtures for reusable setup and teardown.
- Use beforeEach and afterEach for common test setup and cleanup.
- Avoid unnecessary fixtures and hooks.
- Reuse existing fixtures whenever possible.

## 6. Test Case Guidelines

- Write positive and negative test scenarios.
- Keep each test independent.
- Use meaningful test descriptions.
- Add appropriate assertions.
- Avoid fixed waits such as waitForTimeout().
- Prefer Playwright auto-waiting and web-first assertions.

## 7. Test Data Management

- Keep test data separate from test scripts.
- Use Excel or JSON files when required.
- Avoid hardcoding usernames, passwords and environment URLs.
- Use environment variables for configuration.

## 8. Execution and Reporting

- Use the existing Playwright configuration.
- Follow the configured browser, timeout and retry settings.
- Capture screenshots on test failures.
- Generate HTML reports.
- Do not change configuration without permission.

## 9. AI Agent Instructions

- Understand the existing project structure before making changes.
- Reuse existing classes, methods, fixtures and utilities.
- Do not create duplicate files or methods.
- Do not modify existing working code unnecessarily.
- Ask before making major framework changes.
- Explain important code changes in simple language.
- Run relevant tests after making changes and report the results honestly.

## 10. Important Rules

- Follow the existing framework architecture.
- Do not introduce unnecessary dependencies.
- Do not use Selenium or Cypress.
- Use JavaScript, not TypeScript.
- Keep the framework scalable and reusable.
