/* Edit lead */

import { test, expect } from '@playwright/test';

test("Edit Lead", async ({ page }) => {
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByRole('textbox', { name: 'Username' }).fill('DemoSalesManager');
    await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'CRM/SFA' }).click();
    await page.getByRole('link', { name: 'Leads' }).click();
    await page.getByRole('link', { name: 'Create Lead' }).click();
    
    await page.locator('#createLeadForm_companyName').fill('XYZ Corp');
    await page.locator('#createLeadForm_firstName').fill('Saran');
    await page.locator('#createLeadForm_lastName').fill('Kumar');
    await page.locator('input[name="submitButton"]').click();
    await page.waitForTimeout(2000);
    await page.getByRole('link', { name: 'Edit', exact: true }).click();
    await page.locator('#updateLeadForm_companyName').fill('ABC Corp');
    await page.getByRole('button', { name: 'Update', exact: true }).click();
    await expect(page.locator('#viewLead_companyName_sp')).toHaveText(/ABC Corp/);
});