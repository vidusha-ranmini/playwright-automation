import { test, expect } from '@playwright/test';

import {
    standardUser,
    lockedUser,
    problemUser,
    type UserCredentials
} from '../test-data/users';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

const invalidUser: UserCredentials = {
    username: 'invalid_user',
    password: 'wrong_password'
};

// Successful login
test('TC_LOGIN_002 - Verify successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(standardUser);
    await expect(inventoryPage.title).toHaveText('Products');
});

// Locked user cannot log in
test('TC_LOGIN_003 - Verify failed login for locked user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(lockedUser);
    await expect(loginPage.errorMessage).toContainText('locked out');
});

// Problem user can log in, but may see broken product behavior
test('TC_LOGIN_004 - Verify problem user login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(problemUser);
    await expect(inventoryPage.title).toHaveText('Products');
});

test('TC_LOGIN_005 - Verify invalid credentials show an error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(invalidUser);

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
});


