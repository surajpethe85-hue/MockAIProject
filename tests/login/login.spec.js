const { test: base, expect } = require("@playwright/test");
const { LoginPage } = require("../../pages/login.page");
const { loginUrl, credentials, invalidCredentials } = require("./login.data");

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open(loginUrl);
    await use(loginPage);
  },
});

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: testInfo.outputPath("failure.png"),
      fullPage: true,
    });
  }
});

test.describe("OrangeHRM login", () => {
  test(
    "shows the login form and masks the password",
    {
      tag: ["@smoke", "@regression", "@P2"],
    },
    async ({ loginPage }) => {
      await expect(loginPage.heading).toBeVisible();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
    },
  );

  test(
    "logs in with valid credentials",
    {
      tag: ["@smoke", "@regression", "@P1"],
    },
    async ({ loginPage, page }) => {
      await loginPage.login(credentials.username, credentials.password);

      
      await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    },
  );

  test(
    "rejects a valid username with an incorrect password",
    {
      tag: ["@regression", "@P1"],
    },
    async ({ loginPage, page }) => {
      await loginPage.login(
        credentials.username,
        invalidCredentials.incorrectPassword,
      );

      await expect(loginPage.invalidCredentialsMessage).toBeVisible();
      await expect(page).toHaveURL(/\/auth\/login$/);
    },
  );

  test(
    "rejects an unknown username",
    {
      tag: ["@regression", "@P1"],
    },
    async ({ loginPage, page }) => {
      await loginPage.login(
        invalidCredentials.unknownUsername,
        credentials.password,
      );

      await expect(loginPage.invalidCredentialsMessage).toBeVisible();
      await expect(page).toHaveURL(/\/auth\/login$/);
    },
  );

  test(
    "requires both username and password",
    {
      tag: ["@regression", "@P1"],
    },
    async ({ loginPage }) => {
      await loginPage.submitEmptyForm();

      await expect(loginPage.requiredFieldMessages).toHaveCount(2);
    },
  );
});
