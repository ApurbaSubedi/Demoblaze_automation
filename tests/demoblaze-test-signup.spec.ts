import { test, expect } from '@playwright/test';

test.describe('Demoblaze Automation Tests', () => {
    test.beforeEach(async ({ page }) => {
    await page.goto('https://www.demoblaze.com');
    });


test("verify signup functionality", async ({ page }) => {
    const username = 'ravirav';
    const password = 'ravirav';

    await page.click('#signin2');
    await page.fill('#sign-username', username);
    await page.fill('#sign-password', password);
    
    let dialogMessage = page.waitForEvent('dialog');
    await page.getByRole('button', { name: 'Sign up' }).click();
    let dialog = await dialogMessage;
    
    expect(dialog.message()).toMatch(
        /Sign up successful|This user already exist\./,
    );
    console.log(' 1. User signup successful');
    await dialog.accept();
    });
});