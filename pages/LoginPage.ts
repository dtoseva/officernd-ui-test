
import { URLS } from '../config/urls';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{
    private emailInput = this.byName("email");
    private continueBtn = this.byClassButton("continue-sso-button");
    private passwordInput = this.byName("password")
    private signInBtn = this.byTextButton("Sign in");
   
    async open(): Promise<void> {
        await this.page.goto(URLS.login);
    }
    
    async mockReceptcha(): Promise<void>{
        await this.page.addInitScript(() => {
            (window as any).grecaptcha = {
                enterprise: {
                    execute:() => Promise.resolve('moke-token'),
                },
            };
        });
    }

    async login(email: string, password: string): Promise <void>{
        await this.fill(this.emailInput, email);     
        await this.continueBtn.scrollIntoViewIfNeeded();
        await this.click(this.continueBtn);
        await this.fill(this.passwordInput, password);
        await this.click(this.signInBtn);
        await this.page.waitForURL('**/admin/**');
    }
    
}