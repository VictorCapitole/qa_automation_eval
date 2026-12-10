import { Page } from '@playwright/test';
import userData from '../data/constants/constants.json';

export async function login(page: Page, username: string, password: string) {
  await page.goto('/');
  await page.locator(userData.locatorUser).fill(username);
  await page.locator(userData.locatorPassword).fill(password);
  await page.locator(userData.locatorLoginButton).click();
}