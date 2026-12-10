import { test, expect, Page } from '@playwright/test';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator(userData.locatorUser).fill(username);
  await page.locator(userData.locatorPassword).fill(password);
  await page.locator(userData.locatorLoginButton).click();
}

test('req01 happyPath with storage state', async ({ page }) => {
  await page.goto(userData.partialInventory);

  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.locator(userData.error)).toBeVisible();
});

test('req01 unhappy wrong password', async ({ page }) => {
  await login(page, credentials.standard_user, credentials.passwordUnhappy);

  await expect(page).toHaveURL(userData.basePath);
  const errorBanner = page.locator(userData.errorLogin);
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText(userData.unhappyPasswordMessage);
});

test('req01 unhappy locked user', async ({ page }) => {
  await login(page, credentials.locked_user, credentials.password);

  await expect(page).toHaveURL(userData.basePath);
  const errorBanner = page.locator(userData.errorLogin);
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText(userData.unhappyLockedMessage);
});

test('req01 unhappy logged out', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  try {
    await page.goto(userData.partialInventory);

    await expect(page).toHaveURL(userData.basePath);
    const errorBanner = page.locator(userData.errorLogin);
    await expect(errorBanner).toBeVisible();
    await expect(errorBanner).toHaveText(userData.unhappyLoggedoutMessage);
  } finally {
    await context.close();
  }
});