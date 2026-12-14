/* Test to create a new lead in the application */

import { test, expect } from '@playwright/test';

test('Create Lead', async ({ page }) => {
    await page.goto('http://leaftaps.com/opentaps/control/main');
    await page.locator('#username').fill('login');
    await page.locator('#password').fill('password');
    await page.locator('.decorativeSubmit').click();
    await page.locator('text=CRM/SFA').click();
    await page.getByRole('link', { name: 'Leads' , exact: true }).click();
    await page.getByRole('link', { name: 'Create Lead' , exact: true }).click();
    await page.locator('#createLeadForm_companyName').fill('CompanyName');
    await page.locator('#createLeadForm_firstName').fill('FirstName');
    await page.locator('#createLeadForm_lastName').fill('LastName');
    await page.locator('#createLeadForm_personalTitle').fill('Salutation');
    await page.locator('#createLeadForm_generalProfTitle').fill('Title');
    await page.locator('#createLeadForm_annualRevenue').fill('100000');
    await page.locator('#createLeadForm_departmentName').fill('Department');
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('1234567890');
    await page.getByRole('button', { name: 'Create Lead' , exact: true }).click();
});