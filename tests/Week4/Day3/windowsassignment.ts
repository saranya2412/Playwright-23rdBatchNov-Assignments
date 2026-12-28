/* Window Assignment Test */
import { test, expect } from '@playwright/test';

test('Window Assignment', async ({ page }) => {
    await page.goto('http://leaftaps.com/opentaps/control/main');
    await page.getByRole('textbox', { name: 'Username' }).fill('DemoSalesManager');
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'CRM/SFA' }).click();
    await page.getByRole('link', { name: 'Leads' }).click();
    await page.getByRole('link', { name: 'Merge Leads' }).click();
    let [windowlistener1] = await Promise.all([
         page.context().waitForEvent('page'),
         page.locator('//img[@src = "/images/fieldlookup.gif"]').nth(0).click()
    ])
    let childwindow1 = windowlistener1;
     await childwindow1.waitForLoadState();
     await childwindow1.waitForSelector('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a');
     let innertext =  await childwindow1.locator('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a').nth(0).innerText();
     await childwindow1.locator('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a').nth(0).click();
     await page.bringToFront();
     let inputValue = await page.locator("#ComboBox_partyIdFrom").nth(0).inputValue();
     if (innertext == inputValue){
         console.log("Both values are matching for from lead");
} else {
    console.log("Values are not matching for from lead");
}

    let [windowlistener2] = await Promise.all([
         page.context().waitForEvent('page'),
         page.locator('//img[@src = "/images/fieldlookup.gif"]').nth(1).click()
    ])
   let childwindow2 = windowlistener2;
     await childwindow2.waitForLoadState();
     await childwindow2.waitForSelector('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a');
     let innertext2 =  await childwindow2.locator('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a').nth(1).innerText();
     await childwindow2.locator('//div[@class = "x-grid3-cell-inner x-grid3-col-partyId"]//a').nth(1).click();
     await page.bringToFront();
     let inputValue2 = await page.locator("#ComboBox_partyIdTo").nth(0).inputValue();
     if (innertext2 == inputValue2){
         console.log("Both values are matching for To lead");
} else {
    console.log("Values are not matching for To lead");
}
   page.once('dialog', async (dialog) => {
       console.log('Alert type:', dialog.type());
       console.log('Alert message:', dialog.message());
       await dialog.accept();
   });
   await page.getByRole('link', { name: 'Merge', exact: true }).click();
   await page.getByRole('button', { name: 'Send anyway' }).click();
   await expect(page).toHaveTitle(/View Lead/);
});
