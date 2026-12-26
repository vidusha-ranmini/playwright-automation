import { test, expect } from '@playwright/test';

import { products } from '../test-data/products';
import { standardUser } from '../test-data/users';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

for (const product of products) {
    test(`Verify product details - ${product.productName}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        await loginPage.open();
        await loginPage.login(standardUser);

        const productCard = inventoryPage.productCard(product.productName);
        await expect(productCard).toHaveCount(1);
        await expect(productCard.locator('.inventory_item_name'))
            .toHaveText(product.productName);
        await expect(productCard.locator('.inventory_item_price'))
            .toHaveText(product.productPrice);
    });
}