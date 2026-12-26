import { test, expect } from '@playwright/test';
import { standardUser } from '../test-data/users';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

test('TC_SORT_001 - Verify price low to high sorting', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.sortProducts('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    const numericPrices = prices.map(price => Number(price.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sortedPrices);
});