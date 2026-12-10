import { test, expect, Page } from '@playwright/test';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

async function loginAsUser(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator(userData.locatorUser).fill(username);
  await page.locator(userData.locatorPassword).fill(password);
  await page.locator(userData.locatorLoginButton).click();
  await expect(page).toHaveURL(/.*inventory\.html/);
}

async function addDefaultItemToCart(page: Page) {
  await page.locator(userData.addCart).click();
  await expect(page.locator(userData.removeCart)).toBeVisible();
  await expect(page.locator(userData.cartBadge)).toHaveText('1');
}

test('req03 happy', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/.*inventory\.html/);

  const addBtn = page.locator(userData.addCart);
  const removeBtn = page.locator(userData.removeCart);
  const cartBadge = page.locator(userData.cartBadge);

  await addDefaultItemToCart(page);

  await removeBtn.click();

  await expect(addBtn).toBeVisible();
  await expect(removeBtn).toHaveCount(0);
  await expect(cartBadge).toHaveCount(0);
  expect(pageErrors).toHaveLength(0);
});

test('req03 happy from checkout page', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/.*inventory\.html/);

  await addDefaultItemToCart(page);

  await page.locator(userData.cartLink).click();
  await expect(page).toHaveURL(/.*cart\.html/);

  const itemName = page.locator(userData.inventoryItemName).first();
  await expect(itemName).toBeVisible();
  await expect(itemName).toHaveText(userData.inventoryItemString);

  await expect(page.locator(userData.checkout)).toBeVisible();

  await page.locator(userData.removeCart).click();

  await expect(page.locator(userData.inventoryItem)).toHaveCount(0);
  await expect(page.locator(userData.cartBadge)).toHaveCount(0);
  expect(pageErrors).toHaveLength(0);
});

test('req03 unhappy problem_user', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  try {
    await loginAsUser(page, credentials.problem_user, credentials.password);
    await addDefaultItemToCart(page);

    const removeBtn = page.locator(userData.removeCart);
    await removeBtn.click();

    await expect(removeBtn).toBeVisible();
    await expect(page.locator(userData.cartBadge)).toHaveText('1');
    expect(pageErrors).toHaveLength(0);
  } finally {
    await context.close();
  }
});

test('req03 error_user', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  try {
    await loginAsUser(page, credentials.error_user, credentials.password);
    await addDefaultItemToCart(page);

    const removeBtn = page.locator(userData.removeCart);
    await removeBtn.click();

    await expect(removeBtn).toBeVisible();
    await expect(page.locator(userData.cartBadge)).toHaveText('1');
    expect(pageErrors.length).toBeGreaterThan(0);
    expect(pageErrors[0].message).toContain(userData.failedRemoveMessage);
  } finally {
    await context.close();
  }
});