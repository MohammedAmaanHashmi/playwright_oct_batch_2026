import { test } from "@playwright/test";

test("Login to the application", async ({ page }) => {

    await page.goto("https://freelance-learn-automation.vercel.app/login?utm_source=chatgpt.com");

    let title = await page.title();
    console.log("Applicaiton title is " + title);

    let url = page.url();
    console.log("Applicaiton URL is " + url);

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.goto("https://www.saucedemo.com/");

    await page.pause();
    // await page.waitForTimeout(3000);
    await page.goBack();
    // await page.waitForTimeout(3000);

    await page.goBack();
    // await page.waitForTimeout(3000);
    await page.goForward();
    // await page.waitForTimeout(3000);
    await page.goForward();
    // await page.close();

});


test("Login to Application with valid credentails", async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.getByPlaceholder("Enter Email").fill("admin@email.com")
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByText("Sign in").nth(1).click();
    await page.getByAltText("menu").click();
    await page.getByText("sign out").click();

});