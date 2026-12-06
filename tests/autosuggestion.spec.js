import { test, expect } from "@playwright/test";

test("Google AutoSuggestion", async ({ page }) => {

    await page.goto("https://www.google.com/");
    await page.getByRole('button', { name: 'Do not use Chrome' }).click();
    await page.locator("//textarea[@name='q']").fill("Mukesth Otwani");
    const options = page.locator("//ul//li[@role='presentation']");
    const numberOfOption = await options.count();

    console.log("Number of options displayed ", numberOfOption);

    for (let i = 0; i < numberOfOption; i++) {
        const text = await options.nth(i).innerText();
        console.log(text);

        if (text.includes("ai course")) {
            await options.nth(i).click();
            break;
        }
    }

});