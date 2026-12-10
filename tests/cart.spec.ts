import { test, expect, Page } from '@playwright/test';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator(userData.locatorUser).fill(username);
  await page.locator(userData.locatorPassword).fill(password);
  await page.locator(userData.locatorLoginButton).click();
}

async function verifyAddToCartFailed(page: Page) {
  await expect(page.locator(userData.addUnhappyCart)).toBeVisible();
  await expect(page.locator(userData.removeUnhappyCart)).toHaveCount(0);
  await expect(page.locator(userData.cartBadge)).toHaveCount(0);
}

test('req02 happy', async ({ page }) => {
  await page.goto(userData.partialInventory);
  await expect(page).toHaveURL(/.*inventory\.html/);

  await page.locator(userData.addCart).click();

  await expect(page.locator(userData.removeCart)).toBeVisible();
  await expect(page.locator(userData.cartBadge)).toHaveText('1');

  await page.locator(userData.cartLink).click();
  await expect(page).toHaveURL(/.*cart\.html/);
  await expect(
  page.locator(userData.inventoryItemName).first()
    ).toHaveText(userData.inventoryItemString);
  await expect(page.locator(userData.inventoryQuantity)).toHaveText('1');
});

test('req02 unhappy silent', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  try {
    await login(page, credentials.problem_user, credentials.password);
    await expect(page).toHaveURL(/.*inventory\.html/);

    await page.locator(userData.addUnhappyCart).click();

    await verifyAddToCartFailed(page);
    expect(pageErrors).toHaveLength(0);
  } finally {
    await context.close();
  }
});

test('req02 unhappy uncaught exception', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  try {
    await login(page, credentials.error_user, credentials.password);
    await expect(page).toHaveURL(/.*inventory\.html/);

    await page.locator(userData.addUnhappyCart).click();

    await verifyAddToCartFailed(page);
    expect(pageErrors.length).toBeGreaterThan(0);
  } finally {
    await context.close();
  }
});