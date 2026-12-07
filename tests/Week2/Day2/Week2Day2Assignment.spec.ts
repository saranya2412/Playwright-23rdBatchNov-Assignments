/* Use Playwright to launch Edge and Webkit.
2. Create two separate browser instances.
3. Use the following URLs: o Red Bus: https://www.redbus.in o Flipkart:
https://www.flipkart.com */
/* Red Bus (Edge): o Load the home page and print the page title and current URL.
Flipkart (Webkit): o Load the home page and print the page title and current URL. */

import { chromium, test, webkit } from '@playwright/test';

test('Launch Edge and Webkit browsers', async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'This test launches its own browsers.');

  const edgeBrowser = await chromium.launch({ headless: false, channel: 'msedge' });
  try {
    const edgePage = await edgeBrowser.newPage();
    await edgePage.goto('https://www.redbus.in');
    console.log('Edge Browser launched and navigated to Red Bus');
    console.log('Page Title:', await edgePage.title());
    console.log('Current URL:', await edgePage.url());

    const webkitBrowser = await webkit.launch({ headless: false });
    try {
      const webkitPage = await webkitBrowser.newPage();
      await webkitPage.goto('https://www.flipkart.com');
      console.log('Webkit Browser launched and navigated to Flipkart');
      console.log('Page Title:', await webkitPage.title());
      console.log('Current URL:', await webkitPage.url());
    } finally {
      await webkitBrowser.close();
    }
  } finally {
    await edgeBrowser.close();
  }
});





