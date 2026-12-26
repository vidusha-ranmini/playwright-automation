import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
    readonly title: Locator;
    readonly itemSubtotal: Locator;
    readonly confirmationMessage: Locator;

    constructor(private readonly page: Page) {
        this.title = page.locator('.title');
        this.itemSubtotal = page.locator('.summary_subtotal_label');
        this.confirmationMessage = page.getByRole('heading', { name: 'Thank you for your order!' });
    }

    async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.page.getByPlaceholder('First Name').fill(firstName);
        await this.page.getByPlaceholder('Last Name').fill(lastName);
        await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);
    }

    async continue(): Promise<void> {
        await this.page.getByRole('button', { name: 'Continue' }).click();
    }

    async finish(): Promise<void> {
        await this.page.getByRole('button', { name: 'Finish' }).click();
    }
}
