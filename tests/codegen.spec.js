import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://freelance-learn-automation.vercel.app/login');
    await page.getByRole('link', { name: 'New user? Signup' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill('sanjay');
    await page.getByRole('textbox', { name: 'Email' }).fill('sanjay3@gmail.com');
    await page.getByRole('textbox', { name: 'Password must be atleast 6' }).fill('sanjay@1998');
    await page.getByRole('checkbox', { name: 'Java', exact: true }).check();
    await page.getByRole('checkbox', { name: 'SQL' }).check();
    await page.locator('#state').selectOption('Madhya Pradesh');
    await page.locator('#hobbies').selectOption('Playing');
    await page.locator('#hobbies').selectOption('Reading');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('alert')).toContainText('Signup successfully, Please login!');
});