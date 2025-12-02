import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryContainer = page.locator('.inventory_list');
  }

  async validateSuccessfulLogin() {
    await expect(this.title).toBeVisible();
    await expect(this.inventoryContainer).toBeVisible();
    const titleText = await this.title.textContent();
    return titleText?.trim() ?? '';
  }
}
