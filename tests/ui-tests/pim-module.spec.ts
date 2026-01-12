import {expect, test} from "../../fixtures/hooks-fixture";
import pimData from "../../data/ui-data/pim-module-data.json";

test("[PIM] Verify that admin user can add a new employee.",{
    tag: ['@UI','@UAT'],
    annotation:{
        type: 'Test Case Link',
        description: 'LINK-1237'
    }
}, async ({gotoUrl, leftNavPage, pimPage})=>{
    await test.step("Navigate to PIM page", async ()=>{
    await leftNavPage.navigateToPimPage();
    });

    await test.step("Add a new employee", async ()=>{
    await pimPage.addNewEmployee(pimData.firstName, pimData.middleName, pimData.lastName);
    });

    await test.step("Verify that the new employee is added successfully", async ()=>{ 
    await expect (pimPage.employeeFullNameHeader).toBeVisible();
    const expectedFullName = `${pimData.firstName} ${pimData.lastName}`;
    await expect (pimPage.employeeFullNameHeader).toHaveText(expectedFullName);
    });
})