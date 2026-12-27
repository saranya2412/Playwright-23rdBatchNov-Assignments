/* Precondition: - 
Launch Chromium in non-headless mode 
- Use required fixtures - Navigate to https://leafground.com/frame.xhtml 
Requirements: - Interact with the Click Me button inside frame 
- Assert the text changed after clicking the button 
- Get the total count of frames present in the page 
- Interact with the Click Me button present inside the nested frames 
- Assert the text changed after clicking the button */


import { test, expect } from '@playwright/test';

test('frame assignment test', async ({ page }) => {
    await page.goto('https://leafground.com/frame.xhtml');


    const frames = page.frames();
    console.log(`Total frames: ${frames.length}`);

    for (let i = 1; i < frames.length; i++) {
        const button = frames[i].locator('#Click');

        if (await button.count() > 0) {
            const beforeClick = await button.innerText();
            console.log(`Text before clicking in frame ${i}: ${beforeClick}`);
            await button.click();
            const afterClick = await button.innerText();
            console.log(`Text after clicking in frame ${i}: ${afterClick}`);

            if (beforeClick !== 'Count Frames') {  
                expect(afterClick).not.toBe(beforeClick);
                console.log(`Assertion passed for frame all frames`);
            }
        }
    }
});

