import { test, expect } from '@playwright/test';
import { standardUser } from '../test-data/users';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';

// Add one product
test('TC_CART_001 - Verify adding one product to the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.productCard('Sauce Labs Backpack')
        .getByRole('button', { name: 'Remove' })).toBeVisible();
});

// Add two products
test('TC_CART_002 - Verify adding two products to the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.addProduct('Sauce Labs Bike Light');

    await expect(inventoryPage.cartBadge).toHaveText('2');
});

// Verify cart product details
test('TC_CART_003 - Verify cart product details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cartItem = cartPage.item('Sauce Labs Backpack');

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartItem).toHaveCount(1);
    await expect(cartItem.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    await expect(cartItem.locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
});

// Remove a product from the cart
test('TC_CART_004 - Verify removing a product from the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.items).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
});

// Continue shopping from the cart
test('TC_CART_005 - Verify continue shopping returns to products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.continueShopping();

    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

// Complete a purchase
test('TC_CART_006 - Verify checkout and purchase completion', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login(standardUser);
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(checkoutPage.title).toHaveText('Checkout: Your Information');

    await checkoutPage.fillInformation('Test', 'User', '12345');
    await checkoutPage.continue();
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.itemSubtotal).toHaveText('Item total: $29.99');
    await checkoutPage.finish();

    await expect(checkoutPage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.confirmationMessage).toBeVisible();
});

