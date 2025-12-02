import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import users from '../../fixtures/users.json';

test.describe('Negative Login Scenarios', () => {
  test('locked out user shows appropriate error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.lockedUser, users.password);
    const err = await loginPage.getErrorMessage();
    expect(err).toContain('locked out');
  });

  test('invalid credentials show error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

  test('empty username shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', users.password);
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });

  test('empty password shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', '');
    const err = await loginPage.getErrorMessage();
    expect(err).toBeTruthy();
  });
});
