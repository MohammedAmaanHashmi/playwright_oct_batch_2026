import { test, expect } from "@playwright/test";

test("Handle Frames", async ({ page }) => {
    await page.goto("https://letcode.in/frame");
    const frame = page.frameLocator("#firstFr");
    await frame.getByPlaceholder("Enter name").fill("Amaan");

});