import { Page, expect } from '@playwright/test';
import userData from '../data/constants/constants.json';
import credentials from '../data/constants/credentials.json';

export async function goToCheckoutStepOne(page: Page) {
    await page.locator(userData.addCart).click();
    await page.locator(userData.cartLink).click();
    await page.locator(userData.checkout).click();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);
}

export async function fillCheckoutForm(
  page: Page
) {
  await page.locator(userData.firstName).fill('Test');
  await page.locator(userData.lastName).fill('Test');
  await page.locator(userData.postalCode).fill('12345');
}