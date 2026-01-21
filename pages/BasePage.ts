import {Page, Locator } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;

    constructor(page: Page){
        this.page = page;
    }    
    
    protected byName(name: string): Locator{
        return this.page.locator(`input[name ="${name}"]`);
    }

    protected byTextButton(text: string): Locator{
        return this.page.getByRole('button', {name: text});
    }

    protected byClassButton(className: string): Locator{
        return this.page.locator(`button.${className}`);
    }

    protected byAriaLabel(label: string) {
        return this.page.locator(`input[aria-label="${label}"]`);
    }

    protected byTableRow(row: string) {
        return this.page.locator(`tbody.${row}`);
    }

    protected byPlaceholder(placeholder: string): Locator{
        return this.page.locator(`input[placeholder="${placeholder}"]`);
    }

    protected async click(locator: Locator): Promise<void>{
        await locator.waitFor({ state: 'visible'});
        await locator.click();
    }

    protected async fill(locator: Locator, value: string): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(value);
    }
    
}