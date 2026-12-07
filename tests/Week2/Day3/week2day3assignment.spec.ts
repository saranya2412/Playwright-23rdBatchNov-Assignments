/* Write a TypeScript Playwright test to automate the below test scenario using Playwright locators.
URL: https://parabank.parasoft.com/parabank/index.htm */


import{test, expect} from '@playwright/test'
test("Learn locators", async ({page}) => {
    
    await page.goto ("https://parabank.parasoft.com/parabank/index.htm");
    await expect(page.getByAltText('ParaBank')).toBeVisible();
    await page.getByRole('link', {name: 'Forgot login info?'}).click();
    await page.getByText('Locations').nth(1).click();
    await page.getByRole('button', {name: 'Accept All'}).click();
    await page.locator('(//button[contains(@class, "absolute")])[2]').click();
    await page.locator('(//button[contains(@class, "absolute")])[1]').click();
    await page.locator('//input[@placeholder= "Search Keywords"]').fill('Chennai');
} )