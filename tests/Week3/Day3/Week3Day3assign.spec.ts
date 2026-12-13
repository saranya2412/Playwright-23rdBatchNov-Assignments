

import { test, expect } from '@playwright/test';
test('Leafground Input Page', async ({ page }) => {
    await page.goto('https://leafground.com/input.xhtml');
    let disabledTextbox =  page.getByPlaceholder('Disabled');
    await expect(disabledTextbox).toBeDisabled();

    // Validate an Enabled Textbox
    let enabledTextbox =  page.locator('//input [@id  = "j_idt106:float-input"]');
    await expect(enabledTextbox).toBeEditable();
    await enabledTextbox.fill('Saranya');
    // Soft Assertion Practice
    let softAssertionTextbox =  page.locator('//input [@id  = "j_idt106:auto-complete_input"]');
    await expect.soft(softAssertionTextbox).toBeDisabled();
    // Fill Data
    let fillDataTextbox =  page.locator('//input [@id  = "j_idt88:j_idt97"]');
    await fillDataTextbox.clear();
    await fillDataTextbox.fill('Playwright Learning');

});