import { BasePage } from './BasePage';
import { expect } from '@playwright/test';
import { URLS } from '../config/urls';

export class MembersPage extends BasePage{   

    private filterIcon = this.page.locator('a.k-grid-header-menu[aria-label="Name Column menu"]');
    private filterNameInput = this.byPlaceholder("Search for Name");
    private filterBtn = this.byClassButton('k-button-solid-primary');
    private tableRows = this.byTableRow('k-table-tbody tr.k-table-row'); //tbody.k-table-tbody > tr

    async open(): Promise<void>{
        await this.page.goto(URLS.members);
    }    

    async filterByName(name: string): Promise<void>{        
        await this.click(this.filterIcon);
        await this.fill(this.filterNameInput, name);
        await this.click(this.filterBtn);
    }

    async expectResult(count: number): Promise<void>{        
        await expect(this.tableRows).toHaveCount(count)
    }

}