import { test, expect } from "@playwright/test";

test("Registration new User", async function ({ page }) {
     
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByRole("link", { name: "New user? Signup" }).click();
    //await page.getByText("New user? Signup").click();

    await page.getByRole('textbox', { name: 'Name' }).fill("Shrivinayak");
    // await page.getByPlaceholder("Name").fill("Shrivinayak");

    await page.getByRole('textbox', { name: 'Email' }).pressSequentially("Shrivinayak1@gmail.com", { delay: 200 });
    await page.getByPlaceholder('Password').fill("admin@123");
    await page.getByRole('textbox', { name: 'Password must be atleast 6 characters' }).fill("admin@123");

    await page.getByRole("checkbox", { name: "Playwright" }).click();

    await page.getByRole("checkbox", { name: "JavaScript" }).click();

    // await page.getByRole("checkbox", { name: "Playwright" }).check();

    // for id we will # and for class name we use .
    await page.locator("#gender1").click();

    //visible text
    await page.locator("#state").selectOption("Karnataka");

    await page.locator("#hobbies").selectOption(["Playing", "Reading", "Swimming"]);

    await page.getByRole("button", { name: "Sign up" }).click();



});