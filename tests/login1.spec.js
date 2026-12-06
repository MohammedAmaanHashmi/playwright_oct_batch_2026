import { test, expect } from "@playwright/test";


test("Login to Application", async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    //await expect(page).toHaveTitle("Learn Automation AI Courses");
    await expect(page).toHaveTitle(/Automation/);
    await expect(page).toHaveTitle(/automation/i);
});

test("Login to Application with valid credentails", async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByPlaceholder("Enter Email").fill("admin@email.com")
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByText("Sign in").nth(1).click();
    await page.getByAltText("menu").click();
    await expect(page).not.toHaveURL(/login/);
    await page.getByText("sign out").click();
    await expect(page).toHaveURL(/login/);
});

