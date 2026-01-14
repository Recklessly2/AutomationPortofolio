import { test, expect } from '@playwright/test';
import { doLogin } from "../pages/login.ts";

test.beforeEach(async ({ page }) => {
    await page.goto("");
});

test('login test', async ({ page }) => {
    //Act
    await doLogin(page, "tomsmith", "SuperSecretPassword!");
    
    //Assert
    await expect(page.getByText("You logged into a secure area!")).toBeVisible();
    
});