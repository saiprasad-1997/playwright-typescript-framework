import {test, expect} from '../../fixtures/hooks-fixture'; 
import loginData from '../../data/ui-data/login-module-data.json';

// with this code playwright will not use any stored authentication state
test.use({storageState:{
    cookies: [],
    origins: []
}});

test("[Login] Verify that user cannot login with invalid password.",{
    tag: ['@UI','@UAT'],
    annotation:{
        type: 'Test Case Link',
        description: 'LINK-1234'
    }
}, async ({gotoUrl, loginPage, commonUtils})=>{
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    await loginPage.loginToOrangeHrm(userName, loginData.invalidPassword);  
    await expect (loginPage.invalidCredentialsError).toBeVisible();
    await expect (loginPage.invalidCredentialsError).toHaveText(loginData.invalidCredentialsErrorMessage);
    await expect (loginPage.userNameInput).toBeVisible();
});

test("[Login] Verify that user cannot login with invalid username.",{
    tag: ['@UI','@UAT'],
    annotation:{
        type: 'Test Case Link',
        description: 'LINK-1235'
    }
}, async ({gotoUrl, loginPage, commonUtils})=>{
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginToOrangeHrm(loginData.invalidUsername, password);  
    await expect (loginPage.invalidCredentialsError).toHaveText(loginData.invalidCredentialsErrorMessage);
    await expect (loginPage.userNameInput).toBeVisible();
});

test("[Login] Verify that user cannot login with invalid username and password.",{
    tag: ['@UI','@UAT'],
    annotation:{
        type: 'Test Case Link',
        description: 'LINK-1236'
    }
}, async ({gotoUrl, loginPage})=>{
    await loginPage.loginToOrangeHrm(loginData.invalidUsername, loginData.invalidPassword);  
    await expect (loginPage.invalidCredentialsError).toHaveText(loginData.invalidCredentialsErrorMessage);
    await expect (loginPage.userNameInput).toBeVisible();
});

test("[Login] Verify that user can login with valid credentials.",{
    tag: ['@VISUAL','@UAT'],
    annotation:{
        type: 'Test Case Link',
        description: 'LINK-1238'
    }
}, async ({gotoUrl, loginPage, commonUtils, leftNavPage})=>{
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginToOrangeHrm(userName, password);  
    await expect (leftNavPage.orangeHrmLogo).toHaveScreenshot('OrangeHrmLogo.png');
    await expect (leftNavPage.leftNavContainer).toHaveScreenshot('LeftNavContainer.png');
});
