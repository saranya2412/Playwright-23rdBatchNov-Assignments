


import dotenv from "dotenv"

dotenv.config({path:"data/QA.env"})

import  credentials from '../../../data/createlead.json'


import { test, expect } from '@playwright/test';

test.describe.serial('serial way of execution', () => {

test('Data parameterization', async ({ page }) => {

    await page.goto(process.env.BaseUrl as string);
    await page.getByRole('textbox', { name: 'Username' }).fill(process.env.LFUsername as string);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.LFPassword as string);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'CRM/SFA' }).click();
    await page.getByRole('link', { name: 'Leads' }).click();
    await page.getByRole('link', { name: 'Create Lead', exact: true }).click();
    await page.locator('#createLeadForm_companyName').fill(credentials['Company name']);
    await page.locator('#createLeadForm_firstName').nth(0).fill(credentials['First name']);
    await page.locator('#createLeadForm_lastName').nth(0).fill(credentials['Last name']);
    await page.locator('#createLeadForm_dataSourceId').selectOption({ label: credentials['Source'] });
    await page.locator('#createLeadForm_marketingCampaignId').selectOption({ label: credentials['Marketing Campaign'] });
    await page.locator('#createLeadForm_industryEnumId').selectOption({ label: credentials['Industry'] });
    await page.locator('#createLeadForm_currencyUomId').selectOption({ label: credentials['Preferred Currency'] });
    await page.locator('#createLeadForm_generalCountryGeoId').selectOption({ label: credentials['Country'] });
    await page.locator('#createLeadForm_generalStateProvinceGeoId').selectOption({ index: 1 });
    const stateOptions = await page.locator('#createLeadForm_generalStateProvinceGeoId option').allTextContents();
    console.log(`Total states: ${stateOptions.length}`);
    console.log(`States: ${stateOptions.join(', ')}`);
    const marketingCampaignOptions = await page.locator('#createLeadForm_marketingCampaignId option').allTextContents();
    console.log(`Total marketing campaigns: ${marketingCampaignOptions.length}`);
    console.log(`Marketing campaigns: ${marketingCampaignOptions.join(', ')}`);
    await page.locator('input[name="submitButton"][value="Create Lead"]').click();

})
})