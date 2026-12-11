/* create individuals */
import { test, expect } from '@playwright/test';
test("Create Individuals", async ({ page }) => {
     await page.goto("https://login.salesforce.com/?locale=in");
    await page.getByRole('textbox',{name:'Email'}).fill('saranya.saro3@gmail.com')
    await page.getByText('Continue',{exact:true}).click()
    await page.getByLabel("Password for saranya.saro3@gmail.com").fill('Hkumar@123')
    await page.getByRole('button',{name:"Log In"}).click()
    await page.waitForTimeout(30000); //To enter otp
    await page.getByRole('button', {name: 'App Launcher'}).click();
    await page.getByRole('button',{name: "View All Applications"}).click();
    await page.waitForTimeout(5000); // Wait for the page to load before searching for Individuals
    await page.getByPlaceholder('Search apps or items...').waitFor({ state: 'visible' });
    await page.getByPlaceholder('Search apps or items...').fill('Individuals');
    await page.getByRole('link', { name: 'Individuals' }).click();
    await page.getByRole('button', { name: 'Individuals List' , exact: true }).click();
    await page.getByText('New Individual').click();
    await page.getByRole('textbox', { name: 'Last Name *' }).fill('Kumar');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    const individualName = page.locator('//div[@class = "slds-media__body"]//div[@title = "Kumar"]');
    await expect(individualName).toBeVisible();
    console.log("Individual created: " + await individualName.textContent());
    






});