import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import users from '../../fixtures/users.json';

test.describe('Positive Login Scenarios', () => {
  for (const username of users.validUsers) {
    test(`Login as ${username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      await test.step('Go to login page', async () => {
        await loginPage.goto();
      });

      await test.step('Perform login', async () => {
        await loginPage.login(username, users.password);
      });

      await test.step('Validate inventory page', async () => {
        const title = await inventoryPage.validateSuccessfulLogin();
        expect(title.toLowerCase()).toContain('products');
      });
    });
  }
});
