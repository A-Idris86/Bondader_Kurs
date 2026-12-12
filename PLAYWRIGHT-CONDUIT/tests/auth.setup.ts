import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
await page.goto('https://conduit.bondaracademy.com/')
 await page.getByText(' Sign in ').click()
 await page.getByPlaceholder('Email').fill('testschweiz12@123.ch')
 await page.getByPlaceholder('Password').fill('testtest')
 await page.getByRole('button', {name: 'Sign in'}).click()

  await expect(page.getByRole('link', { name: 'new Article' })).toBeVisible();

  await page.context().storageState({ path: authFile });
});