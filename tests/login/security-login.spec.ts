import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Security Login Tests', () => {
  const sqlPayload = "' OR '1'='1";
  const xssPayload = '<script>alert("xss")</script>';

  test('SQL injection should be handled gracefully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(sqlPayload, 'password');
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

  test('XSS payload should not break the app', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(xssPayload, 'password');
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });
});
