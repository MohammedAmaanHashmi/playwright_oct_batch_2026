import { test, expect } from "@playwright/test";


// overall test timeout is 30 seconds
test("wait test ", async ({ page }) => {

    //test.setTimeout(30000) //set the overall time for the test
    // test.setTimout(0)

    //navigation timeout
    await page.goto("https://freelance-learn-automation.vercel.app/login", { timeout: 120000 });

    await expect(page).toHaveURL(/mukesh/, { timeout: 15000 });

    await page.waitForTimeout(10000);

    //action timeout
    //await page.getByPlaceholder("Mukesh otwani").fill("asdad", { timeout: 60000 });

    //  await page.getByPlaceholder("Mukesh").click({ t,{tjimeout: 60000 });

    //custom wait
    //  await page.locator("#la-loader-spin").waitFor({ state: "hidden", timeout: 12000 });


});