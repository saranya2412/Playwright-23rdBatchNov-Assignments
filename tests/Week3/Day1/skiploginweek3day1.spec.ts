/* Test to skip login using stored authentication state */

import { test, expect } from '@playwright/test';

test.use({ storageState: 'playwright/.auth/user.json' });

test('Skip login using stored authentication state', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await expect(page).toHaveURL(/.*opentaps\/control\/main/);
});