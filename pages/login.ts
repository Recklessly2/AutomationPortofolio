import {Page} from "@playwright/test";

export async function doLogin(page: Page, username: string, password: string) {
   
    await page.fill("#username", username);
    await page.fill("#password", password);
    await page.click("button[type='submit']");
}