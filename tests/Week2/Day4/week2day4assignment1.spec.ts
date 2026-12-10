/* Assignment: 1 Create Lead */

import { test, expect } from '@playwright/test';

test("Create Lead", async ({ page }) => {
    
    await page.goto("https://login.salesforce.com/?locale=in");
    await page.getByRole('textbox',{name:'Email'}).fill('saranya.saro3@gmail.com')
    await page.getByText('Continue',{exact:true}).click()
    await page.getByLabel("Password for saranya.saro3@gmail.com").fill('Hkumar@123')
    await page.getByRole('button',{name:"Log In"}).click()
    await page.waitForTimeout(30000); //To enter otp
    await page.getByRole('button', {name: 'App Launcher'}).click();
    await page.getByRole('button',{name: "View All Applications"}).click();
    //await page.locator('.slds-spinner_container').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await page.getByRole('combobox', { name: 'Search apps or items...' }).fill('Sales');
    const spinner = page.locator('.slds-spinner');

    if (await spinner.count() > 0) {
    await spinner.first().waitFor({ state: 'hidden' });}
    await expect(page.getByRole('link', { name: 'Sales', exact: true })).toBeVisible();

    await page.getByRole('link', { name: 'Sales', exact: true }).click();
    await page.getByRole('link', { name: 'Leads' }).click();
    await page.getByRole('button', { name: 'New' }).click();   

    await page.getByRole('combobox', { name: 'Salutation' }).click();
    await page.getByRole('option', { name: 'Mrs.' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Saran');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Kumar');
    await page.getByRole('textbox', { name: 'company' }).fill('ABC Corp');
    await page.getByRole('button', { name: 'Save',exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Mrs.Saran Kumar' })).toBeVisible();
})