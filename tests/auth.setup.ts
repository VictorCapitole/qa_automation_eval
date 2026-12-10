import { test as setup, expect } from '@playwright/test';
import path from 'path';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

export const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('create storageState for standard_user', async ({ page }) => {
  await page.goto('/');

  await page.locator(userData.locatorUser).fill(credentials.standard_user);
  await page.locator(userData.locatorPassword).fill(credentials.password);
  await page.locator(userData.locatorLoginButton).click();

  // Confirm login succeeded before writing state to disk
  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.locator(userData.locatorInventoryContainer)).toBeVisible();

  await page.context().storageState({ path: authFile });
});