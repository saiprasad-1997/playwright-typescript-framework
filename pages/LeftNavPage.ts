import { Page, Locator } from "@playwright/test";

export class LeftNavPage{
    readonly page:Page;
    readonly pimLink: Locator;
    readonly orangeHrmLogo: Locator;
    readonly leftNavContainer: Locator;

    constructor(page:Page){
        this.page=page;
        this.pimLink=page.getByRole('link', { name: 'PIM' });
        this.orangeHrmLogo=page.locator("//img[@alt='client brand banner']");
        this.leftNavContainer=page.locator("//div[@class='oxd-sidepanel-body']");
    }

    /**
     * Navigate to PIM Page
     */
    async navigateToPimPage(){
        await this.pimLink.click();
    }
}