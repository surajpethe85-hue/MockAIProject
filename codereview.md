# Playwright Automation – Code Review Guidelines

## 1. General Code Review

- Check whether the code follows the existing framework structure.
- Ensure code is clean, readable and maintainable.
- Identify duplicate or unnecessary code.
- Check naming conventions for classes, methods and variables.
- Avoid unnecessary complexity.

## 2. Playwright Best Practices

- Use recommended Playwright locators.
- Prefer getByRole(), getByLabel(), getByText() and getByTestId().
- Avoid unstable XPath and CSS selectors.
- Avoid unnecessary waitForTimeout().
- Use auto-waiting wherever possible.
- Use proper web-first assertions.

## 3. Page Object Model (POM)

- Ensure locators are maintained inside the respective page classes.
- Keep page-specific actions inside POM classes.
- Keep common reusable browser actions inside BasePage.
- Avoid duplicate methods across page classes.
- Ensure proper inheritance and code reusability.

## 4. Test Case Review

- Verify positive and negative test scenarios.
- Ensure each test has meaningful test descriptions.
- Check whether assertions validate the expected results.
- Ensure tests are independent.
- Avoid unnecessary test dependencies.
- Check proper use of test.beforeEach and test.afterEach.

## 5. Fixtures and Hooks

- Verify fixtures are used correctly.
- Check proper setup and teardown using use().
- Avoid unnecessary fixture creation.
- Ensure browser resources are handled properly.
- Reuse existing fixtures wherever possible.

## 6. Error Handling

- Identify missing error handling.
- Check whether failures provide useful error messages.
- Avoid silently ignoring errors.
- Ensure failed tests are reported correctly.

## 7. Test Data and Configuration

- Check whether test data is maintained separately.
- Avoid hardcoded credentials and URLs.
- Verify environment variables are used correctly.
- Do not expose sensitive information in logs.

## 8. Performance and Optimization

- Identify unnecessary browser actions.
- Avoid duplicate navigation and repeated element searches.
- Use reusable methods wherever possible.
- Avoid unnecessary fixed waits.
- Ensure tests execute efficiently.

## 9. Reporting and Debugging

- Verify screenshots are captured on failures.
- Check logging and reporting implementation.
- Ensure useful debugging information is available.
- Check whether error messages clearly identify the failed test.

## 10. Code Review Output

For every code review, provide:

1. **Issues Found:** Identify bugs and coding mistakes.
2. **Improvements:** Suggest better approaches.
3. **Best Practices:** Highlight Playwright best practices not followed.
4. **Code Suggestions:** Provide corrected code wherever necessary.
5. **Severity:** Classify issues as Critical, High, Medium or Low.

## 11. Important Review Rules

- Do not modify any files during code review.
- Do not change the existing framework architecture.
- Do not introduce unnecessary dependencies.
- Do not rewrite working code without a valid reason.
- Explain every issue in simple English.
- If the code is correct, clearly mention that no major issues were found.
