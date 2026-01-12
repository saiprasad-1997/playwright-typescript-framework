import { expect } from '@playwright/test';
import {test} from '../../fixtures/common-fixture.ts';

test("Global setup for the auto login feature", async ({page, loginPage, dashboardPage, commonUtils})=>{

    loginPage.gotoOrengeHrm();
    const decryptedUsername = commonUtils.decryptData(process.env.USER_NAME!);
    const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginToOrangeHrm(decryptedUsername, decryptedPassword);
    await page.waitForURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);
    await expect(dashboardPage.dashboardHeadingLocator).toHaveText('Dashboard');
    await page.context().storageState({path:'./authfile/global-storage.json'});
})