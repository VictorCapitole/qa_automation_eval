import { expect, test, type Page } from "@playwright/test";

const BASE_URL = "https://www.saucedemo.com/";
const USERNAME = "standard_user";
const PASSWORD = "secret_sauce";

async function login(page: Page): Promise<void> {
  await page.goto(BASE_URL);
  await page.getByTestId("user-name").fill(USERNAME);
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
  await page.getByTestId("shopping_cart_container").click();

  await expect(page).toHaveURL(/cart\.html$/);
  const cartItems = page.getByTestId("cart_contents_container").getByTestId("inventory_container");
  await expect(cartItems).toHaveCount(1);
  await expect(cartItems.getByTestId("item_4_title_link")).toHaveText("Sauce Labs Backpack");
});

test("Req03 - a user can remove a product from the cart", async ({ page }) => {
  await login(page);
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await page.getByTestId("shopping-cart-link").click();

  await page.getByTestId("remove-sauce-labs-backpack").click();

  await expect(page.getByTestId("cart_contents_container").getByTestId("inventory_container")).toHaveCount(0);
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
  await expect(page.getByTestId("item_4_title_link")).toHaveText("Sauce Labs Backpack");
  await page.getByTestId("finish").click();

  await expect(page).toHaveURL(/checkout-complete\.html$/);
  await expect(page.getByTestId("checkout_complete_container")).toHaveText("Thank you for your order!");
});
