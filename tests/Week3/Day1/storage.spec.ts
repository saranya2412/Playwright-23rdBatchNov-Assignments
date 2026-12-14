
/* Test to login and save storage state */
import { test, expect } from '@playwright/test';

test('Login and save storage state', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.locator('#username').fill('login');
    await page.locator('#password').fill('password');
    await page.locator('.decorativeSubmit').click();
    await page.locator('text=CRM/SFA').click();
    await page.context().storageState({ path: 'playwright/.auth/user.json' });
});