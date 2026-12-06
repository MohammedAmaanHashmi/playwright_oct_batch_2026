import { test, expect } from "@playwright/test";

test("Verify Page Title", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page).toHaveTitle("OrangeHRM");
    console.log("Title should contain HRM");

})

test("Verify Url", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page).toHaveURL(/orangehrmlive/);
    console.log("URL should contain orangehrmlive");
});

test("Login Validation", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole('textbox', { name: "username" }).fill("Admin");
    await page.getByRole('textbox', { name: "Password" }).fill("admin123")
    await page.getByRole('button', { name: "Login" }).click();
    await expect(page).toHaveURL(/dashboard/, { timeout: 3000 });
    console.log("User should successfully navigate to Dashboard page");

});