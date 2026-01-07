import { Locator, Page } from "@playwright/test";

export class PimPage{

    readonly page:Page;
    readonly addEmployeeButton: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly saveButton: Locator;
    readonly employeeFullNameHeader: Locator;

    constructor(page:Page){
        this.page=page;
        this.addEmployeeButton=page.locator("//button[normalize-space()='Add']");
        this.firstNameInput=page.locator("//input[@placeholder='First Name']");
        this.middleNameInput=page.locator("//input[@placeholder='Middle Name']");
        this.lastNameInput=page.locator("//input[@placeholder='Last Name']");
        this.saveButton=page.locator("//button[normalize-space()='Save']");
        this.employeeFullNameHeader=page.locator("//div[@class='orangehrm-edit-employee-name']");
    }

    /**
     * This method adds a new employee
     * @param firstName 
     * @param middleName 
     * @param lastName 
     */
    async addNewEmployee(firstName:string, middleName:string, lastName:string){
        await this.addEmployeeButton.click();
        await this.firstNameInput.fill(firstName);
        await this.middleNameInput.fill(middleName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();
    }
}