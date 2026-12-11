/* Login to https://login.salesforce.com
2. Click on the toggle menu button from the left corner
3. Click View All and click Individuals from App Launcher
4. Click on the Individuals tab
5. Search the Individuals last name
6. Click on the Dropdown icon and Select Edit
7. Select Salutation as 'Mr'
8. Now enter the first name
9. Click on Save and Verify the first name */

import { test, expect } from '@playwright/test';
test.use({
    storageState: 'Utils/sflogin.json' //this will use the storage state from the sflogin.json file to bypass the login process and directly access the authenticated state of the application.
})
test("Edit Individual", async ({ page }) => {
       await page.goto("https://orgfarm-cf1650f114-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome");
    
       await page.getByRole('button', {name: 'App Launcher'}).click();
       await page.getByRole('button',{name: "View All Applications"}).click();
       await page.getByPlaceholder('Search apps or items...').waitFor({ state: 'visible' });
       await page.getByPlaceholder('Search apps or items...').fill('Individuals');
       await page.getByRole('link', { name: 'Individuals' }).click();
       await expect(page.getByRole('link', { name: 'Kumar' , exact: true })).toBeVisible();
       await page.getByRole('button', {name : 'Show more actions' , exact: true} ).click();
       await page.locator('//div[@class = "forceActionLink"]').nth(0).click();
       await page.getByRole('combobox', { name: 'Salutation --None--' }).selectOption('Mr');
       await page.getByRole('textbox', { name: 'First Name' }).fill('Saranya');
       await page.getByRole('button', { name: 'Save', exact: true }).click();
     const Firstname = page.locator('//div[@class = "slds-media__body"]//div[@title = "Saranya Kumar"]');
    await expect(Firstname).toBeVisible();
    console.log("Individual Edited: " + await Firstname.textContent());
    

})