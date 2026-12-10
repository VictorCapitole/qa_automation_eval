import { expect, test, type Page } from "@playwright/test";

const BASE_URL = "https://www.saucedemo.com/";
const USERNAME = "standard_user";
const PASSWORD = "secret_sauce";

async function login(page: Page): Promise<void> {
  await page.goto(BASE_URL);
  await page.getByTestId("username").fill(USERNAME);
  await page.getByTestId("password").fill(PASSWORD);
  await page.getByTestId("login-button").click();
  await expect(page).toHaveURL(/inventory\.html$/);
}

test("Req01 - a user can log in successfully", async ({ page }) => {
  await login(page);

  await expect(page.getByTestId("title")).toHaveText("Products");
  await expect(page.getByTestId("inventory-list").getByTestId("inventory-item")).toHaveCount(6);
});

test("Req02 - a user can add a product to the cart", async ({ page }) => {
  await login(page);

  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
  await page.getByTestId("shopping-cart-link").click();

  await expect(page).toHaveURL(/cart\.html$/);
  const cartItems = page.getByTestId("cart-list").getByTestId("inventory-item");
  await expect(cartItems).toHaveCount(1);
  await expect(cartItems.getByTestId("inventory-item-name")).toHaveText("Sauce Labs Backpack");
});

test("Req03 - a user can remove a product from the cart", async ({ page }) => {
  await login(page);
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await page.getByTestId("shopping-cart-link").click();

  await page.getByTestId("remove-sauce-labs-backpack").click();

  await expect(page.getByTestId("cart-list").getByTestId("inventory-item")).toHaveCount(0);
  await expect(page.getByTestId("shopping-cart-badge")).toHaveCount(0);
});

test("Req04 - a user can complete an order", async ({ page }) => {
  await login(page);
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await page.getByTestId("shopping-cart-link").click();
  await page.getByTestId("checkout").click();

  await page.getByTestId("firstName").fill("Victor");
  await page.getByTestId("lastName").fill("Ruiz");
  await page.getByTestId("postalCode").fill("28001");
  await page.getByTestId("continue").click();

  await expect(page).toHaveURL(/checkout-step-two\.html$/);
  await expect(page.getByTestId("inventory-item-name")).toHaveText("Sauce Labs Backpack");
  await page.getByTestId("finish").click();

  await expect(page).toHaveURL(/checkout-complete\.html$/);
  await expect(page.getByTestId("complete-header")).toHaveText("Thank you for your order!");
});
