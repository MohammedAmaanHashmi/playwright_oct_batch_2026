import { test, expect } from "@playwright/test";

test("create course, delete course", async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByPlaceholder("Enter Email").fill("admin@email.com");
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByRole('Button', { name: "Sign in" }).click();
    await page.getByText("Manage", { exact: true }).click();
    // await page.getByText("Manage", { exact: true }).hover();
    await page.getByRole('link', { name: "Manage Courses" }).click();
    await page.getByRole('button', { name: "Add New Course" }).click();
    await page.locator("#thumbnail").setInputFiles("./testData/file1.png");
    // await page.locator("#thumbnail").setInputFiles(["./testData/file1.png", "./testData/file2.png", "./testData/file3.png"]); //to upload multiple files
    //await page.locator("#thumbnail").setInputFiles([]); - To remove uploaded files
    await page.locator("#name").fill("Automation course 1");
    await page.locator("#description").fill("Sample Description");
    await page.locator("#name").fill("Automation course 1");
    await page.locator("#instructorNameId").fill("Mukesh Otwani");
    await page.locator("#price").fill("350");
    await page.locator("//input[@name='startDate']").click();
    await page.getByLabel("Choose Monday, November 30th, 2026").click();
    await page.locator("input[name='endDate']").click();
    await page.getByRole('option', { name: "Choose Thursday, December 31st, 2026", exact: true }).click();
    await page.getByText("Select Category", { exact: true }).click();
    await page.getByRole('button', { name: 'Playwright' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText("Automation course 1")).toBeVisible();
    await page.locator("//td[text()='Automation course 1']//following::button[text()='Delete'][1]").click();
    await expect(page.getByText("Automation course 1")).not.toBeVisible();
    await page.getByRole('img', { name: 'menu' }).click();
    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
});