import { test, expect } from "@playwright/test";


test("Sample Test 1", async ({ page }) => {
    // actual values will come from our playwright 
    // expected will come from our testcases or from requirement
    expect(10).toBe(10);

});


test("Sample Test 2", async ({ page }) => {
    // actual values will come from our playwright 
    // expected will come from our testcases or from requirement
    expect("Playwright").toBe("playwright");
});