import {test as baseTest} from "./common-fixture";

type HooksFixtures = {
    gotoUrl: any;
    // logout: any;
}

export const test = baseTest.extend<HooksFixtures>({
    gotoUrl: async ({loginPage}: any, use: any) => {
        await loginPage.gotoOrengeHrm();
        await use();
    }
    // logout: async ({userPage}: any, use: any) => {
    //     await use();
    //     await userPage.logoutFromApplication();
    // }
});    

export { expect } from '@playwright/test';