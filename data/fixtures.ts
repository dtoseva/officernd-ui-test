import { test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { MembersPage } from '../pages/MembersPage';

type pages = {
    loginPage: LoginPage,
    memberPage: MembersPage
};

export const test = baseTest.extend<pages>({
    loginPage: async({page}, use) =>{
        await use(new LoginPage(page));
    },

    memberPage: async({page}, use) =>{
        await use(new MembersPage(page));
    }
})
