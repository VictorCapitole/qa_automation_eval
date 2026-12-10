import { test, expect, Page } from '@playwright/test';
import path from 'path';
import fs from 'fs';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

async function loginAsUser(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator(userData.locatorUser).fill(username);
  await page.locator(userData.locatorPassword).fill(password);
  await page.locator(userData.locatorLoginButton).click();
  await expect(page).toHaveURL(/.*inventory\.html/);
}

async function addItemAndGoToCheckoutStepOne(page: Page) {
  await page.locator(userData.addCart).click();
  await page.locator(userData.cartLink).click();
  await page.locator(userData.checkout).click();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);
}

async function fillCheckoutForm(
  page: Page,
  firstName = 'Test',
  lastName = 'Test',
  postalCode = '12345'
) {
  await page.locator(userData.firstName).fill(firstName);
  await page.locator(userData.lastName).fill(lastName);
  await page.locator(userData.postalCode).fill(postalCode);
}

test('req04 happy standard', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await page.goto(userData.partialInventory);
  await expect(page).toHaveURL(/.*inventory\.html/);

  const cartBadge = page.locator(userData.cartBadge);
  await addItemAndGoToCheckoutStepOne(page);
  await expect(cartBadge).toHaveText('1');

  await fillCheckoutForm(page, 'Test', 'Test', '12345');
  await page.locator(userData.continue).click();

  await expect(page).toHaveURL(/.*checkout-step-two\.html/);
  await expect(page.locator(userData.inventoryItemName)).toHaveText(
    userData.inventoryItemString
  );
  await page.locator(userData.finish).click();

  await expect(page).toHaveURL(/.*checkout-complete\.html/);
  await expect(page.locator(userData.completeHeader)).toHaveText(
    userData.completeMessage
  );
  await expect(cartBadge).toHaveCount(0);
  expect(pageErrors).toHaveLength(0);

  const downloadPromise = page.waitForEvent('download');
  await page.locator(userData.downloadButton).click();
  const download = await downloadPromise;

  const filePath = path.join(
    __dirname,
    userData.downloadPath,
    download.suggestedFilename()
  );
  await download.saveAs(filePath);

  expect(fs.existsSync(filePath)).toBeTruthy();
});

test('req04 unhappy fields', async ({ page }) => {
  const errorBanner = page.locator(userData.errorLogin);

  await page.goto(userData.partialInventory);
  await addItemAndGoToCheckoutStepOne(page);

  await page.locator(userData.continue).click();
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText(userData.firstNameMessage);

  await page.locator(userData.firstName).fill('Test');
  await page.locator(userData.continue).click();
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText(userData.lastNameMessage);

  await page.locator(userData.lastName).fill('Test');
  await page.locator(userData.continue).click();
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText(userData.PostalMessage);

  await expect(page).toHaveURL(/.*checkout-step-one\.html/);
});

test('req04 problem_user', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  try {
    await loginAsUser(page, credentials.problem_user, credentials.password);
    await addItemAndGoToCheckoutStepOne(page);

    await fillCheckoutForm(page, 'test', 'test', '12345');

    await expect(page.locator(userData.firstName)).toHaveValue('test');
    await expect(page.locator(userData.lastName)).toHaveValue('');

    await page.locator(userData.continue).click();
    await expect(page.locator(userData.errorLogin)).toHaveText(
      userData.lastNameMessage
    );
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
  } finally {
    await context.close();
  }
});

test('req04 error_user', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  try {
    await loginAsUser(page, credentials.error_user, credentials.password);
    await addItemAndGoToCheckoutStepOne(page);

    await fillCheckoutForm(page, 'test', 'test', '12345');
    expect(pageErrors.length).toBeGreaterThan(0);

    await page.locator(userData.continue).click();
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);

    const errorsBeforeFinish = pageErrors.length;
    await page.locator(userData.finish).click();

    expect(pageErrors.length).toBeGreaterThan(errorsBeforeFinish);
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(page.locator(userData.completeHeader)).toHaveCount(0);
  } finally {
    await context.close();
  }
});