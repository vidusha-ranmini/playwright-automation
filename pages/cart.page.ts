import { type Locator, type Page } from '@playwright/test';

export class CartPage {
    readonly title: Locator;
    readonly items: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(private readonly page: Page) {
        this.title = page.locator('.title');
        this.items = page.locator('.cart_item');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }

    item(productName: string): Locator {
        return this.items.filter({ hasText: productName });
    }

    async removeItem(productName: string): Promise<void> {
        await this.item(productName).getByRole('button', { name: 'Remove' }).click();
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }
}
