/* create individuals */
import { test, expect } from '@playwright/test';
test.use({
    storageState: 'Utils/sflogin.json' //this will use the storage state from the sflogin.json file to bypass the login process and directly access the authenticated state of the application.
})
test("Create Individuals", async ({ page }) => {
    await page.goto("https://orgfarm-cf1650f114-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome");
    await page.waitForTimeout(20000); //To enter otp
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