import{Locator,Page} from '@playwright/test';

export class UserPage{

    readonly page:Page;
    readonly userMenu:Locator;
    readonly logoutButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.userMenu=page.locator("//span[@class='oxd-userdropdown-tab']");
        this.logoutButton=page.locator("//a[normalize-space()='Logout']");
    }

    async logoutFromApplication(){
        await this.userMenu.click();
        await this.logoutButton.click();
    }
}