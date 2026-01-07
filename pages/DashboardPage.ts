import { Locator, Page } from "@playwright/test";

export class DashboardPage {

    readonly page: Page;
    readonly dashboardHeadingLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardHeadingLocator = page.getByRole('heading', { name: 'Dashboard' });
    }

}