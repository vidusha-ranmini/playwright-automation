import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
    readonly title: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;

    constructor(private readonly page: Page) {
        this.title = page.locator('.title');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    }

    productCard(productName: string): Locator {
        return this.page.locator('.inventory_item').filter({
            has: this.page.getByText(productName, { exact: true })
        });
    }

    async addProduct(productName: string): Promise<void> {
        await this.productCard(productName)
            .getByRole('button', { name: 'Add to cart' })
            .click();
    }

    async openCart(): Promise<void> {
        await this.page.locator('.shopping_cart_link').click();
    }

    async sortProducts(order: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
        await this.sortDropdown.selectOption(order);
    }
}
