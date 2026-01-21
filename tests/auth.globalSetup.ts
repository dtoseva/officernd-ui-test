import {chromium} from '@playwright/test';
import { config } from '../config/config';
import { LoginPage } from '../pages/LoginPage';

export default async function globalSetup() {
    const browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage(); 
    
    const loginPage = new LoginPage(page);
    
    await page.goto(`${process.env.BASE_URL}/login`);    

    await page.addInitScript(() => {
        (window as any).grecaptcha = {
            enterprise: {
                execute: () => Promise.resolve('mock-token')
                
            },
        };
    });    
    
    await loginPage.login(config.credentials.email, config.credentials.password);    

    await page.waitForURL('**/admin/**');

    await context.storageState({ path: 'auth.json' });
    await browser.close();

}