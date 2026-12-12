import { test, expect } from "@playwright/test";

test("automating shadow element", async ({ page }) => {

    await page.goto("https://selectorshub.com/xpath-practice-page/");
    await page.locator("#kils").fill("Testing");

});