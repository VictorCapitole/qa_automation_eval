import { expect } from "@playwright/test";
import { Given, Then, When } from "./fixtures";
import { users } from "../data/users";

When("product {string} is added from the inventory", async ({ inventoryPage }, productName: string) => {
  await inventoryPage.addProduct(productName);
});

When("the product is added from its details", async ({ productDetailsPage }) => {
  await productDetailsPage.addProductToCart();
});

When("the product is removed from its details", async ({ productDetailsPage }) => {
  await productDetailsPage.removeProductFromCart();
});

When("product {string} is removed from the inventory", async ({ inventoryPage }, productName: string) => {
  await inventoryPage.removeProduct(productName);
});

When("the cart is opened", async ({ appNavigation }) => {
  await appNavigation.openCart();
});

When("product {string} is removed from the cart", async ({ shoppingCartPage }, productName: string) => {
  await shoppingCartPage.removeProduct(productName);
});

Then("the cart counter shows {int} items", async ({ shoppingCartPage }, count: number) => {
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(count);
});

Then("the cart contains product {string}", async ({ shoppingCartPage }, productName: string) => {
  await expect.poll(() => shoppingCartPage.itemNames()).toContain(productName);
});

Then("the cart contains only product {string}", async ({ shoppingCartPage }, productName: string) => {
  await expect.poll(() => shoppingCartPage.itemNames()).toEqual([productName]);
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(1);
});

Then("the cart contains products {string} and {string}", async (
  { shoppingCartPage },
  firstProduct: string,
  secondProduct: string,
) => {
  await expect.poll(() => shoppingCartPage.itemNames()).toEqual([firstProduct, secondProduct]);
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(2);
});

Then("the cart is empty", async ({ shoppingCartPage }) => {
  await expect.poll(() => shoppingCartPage.itemNames()).toEqual([]);
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(0);
});

Given("the inventory contains products {string} and {string}", async (
  { loginPage, inventoryPage, scenarioData },
  firstProduct: string,
  secondProduct: string,
) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
  await expect(inventoryPage.heading()).toBeVisible();
  const entries = await inventoryPage.productEntries();
  scenarioData.expectedOrderItems = entries.filter(({ name }) => name === firstProduct || name === secondProduct);
  await inventoryPage.addProduct(firstProduct);
  await inventoryPage.addProduct(secondProduct);
});