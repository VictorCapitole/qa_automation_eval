import { expect } from "@playwright/test";
import { Given, Then, When } from "./fixtures";
import { credentialVariants, users } from "../data/users";

Given("the login page is open", async ({ loginPage }) => {
  await loginPage.open();
});

Given("an authenticated session exists", async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
});

When("valid credentials are submitted", async ({ loginPage }) => {
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
});

When("invalid credentials are submitted", async ({ loginPage }) => {
  await loginPage.submitCredentials(users.invalid.username, users.invalid.password);
});

When("credential variant {string} is submitted", async ({ loginPage }, variant: string) => {
  const credentials = credentialVariants[variant as keyof typeof credentialVariants];
  if (!credentials) throw new Error(`Unknown credential variant: ${variant}`);
  await loginPage.submitCredentials(credentials.username, credentials.password);
});

When("credentials for a locked account are submitted", async ({ loginPage }) => {
  await loginPage.submitCredentials(users.locked.username, users.locked.password);
});

When("credentials are submitted without a username", async ({ loginPage }) => {
  await loginPage.submitEmptyCredentials();
});

When("credentials are submitted without a password", async ({ loginPage }) => {
  await loginPage.submitUsernameOnly(users.standard.username);
});

When("the session is ended", async ({ sideMenu }) => {
  await sideMenu.logout();
});

When("the inventory route is opened directly", async ({ appNavigation }) => {
  await appNavigation.openInventory();
});

When("the authenticated page is reloaded", async ({ page }) => {
  await page.reload();
});

Then("the inventory page is displayed", async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.heading()).toBeVisible();
});

Then("the login page is displayed", async ({ page, loginPage }) => {
  await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  await expect(loginPage.usernameField()).toBeVisible();
});

Then("the authentication error {string} is displayed", async ({ loginPage }, message: string) => {
  await expect(loginPage.errorMessage()).toContainText(message);
});