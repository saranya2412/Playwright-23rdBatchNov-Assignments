/* 1. Launch the Telerik Contact Page.
2. Identify the three dropdown elements.
3. Select the first dropdown option, General Inquiries, using Value.
4. Select the second dropdown option, DevCraft, using Label.
5. Select the third dropdown option, Afghanistan, using Index.
6. Verify that all three dropdowns display the expected selections.
7. Capture the execution screenshot. */

import { test, expect } from '@playwright/test';
test('Telerik Contact Page dropdowns', async ({ page }) => {
    await page.goto('https://www.telerik.com/contact');

    //Identify the three dropdown elements
    const firstDropdown = page.locator('#Dropdown-1');
    const secondDropdown = page.locator('#Dropdown-2');
    const thirdDropdown = page.locator('#Country-1');
    await expect(firstDropdown).toBeVisible();
    await expect(secondDropdown).toBeVisible();
    await expect(thirdDropdown).toBeVisible();

    //Select the first dropdown option, General Inquiries, using Value
    const firstOption = await page.selectOption('#Dropdown-1', { value: 'General Inquiries' });
    //Select the second dropdown option, DevCraft, using Label
    const secondOption = await page.selectOption('#Dropdown-2', { label: 'DevCraft' });
    //Select the third dropdown option, Afghanistan, using Index
    const thirdOption = await page.selectOption('#Country-1', { index: 2 });
    //Verify that all three dropdowns display the expected selections
    expect(firstOption).toContain('General Inquiries');
    expect(secondOption).toContain('DevCraft');
    expect(thirdOption).toContain('Afghanistan');
    //Capture the execution screenshot
    await page.screenshot({ path: 'dropdowns.png' });
});
