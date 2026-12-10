import { expect } from "@playwright/test";
import { Given, Then, When } from "./fixtures";
import { users } from "../data/users";

Given("the product inventory is open", async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
  await expect(inventoryPage.heading()).toBeVisible();
});

When("the catalog is sorted by {string}", async ({ inventoryPage, scenarioData }, option: string) => {
  scenarioData.productsBeforeSort = await inventoryPage.productEntries();
  await inventoryPage.sortBy(option);
});

Then("the product catalog is displayed with actionable entries", async ({ inventoryPage }) => {
  const entries = await inventoryPage.productEntries();
  expect(entries.length).toBeGreaterThan(0);

  for (const entry of entries) {
    const card = inventoryPage.productCard(entry.name);
    await expect(card).toBeVisible();
    await expect(card.getByRole("button", { name: "Add to cart" })).toBeVisible();
    expect(entry.price).toBeGreaterThan(0);
    expect(entry.description).not.toBe("");
  }
});

Then("the full product catalog is ordered by {string}", async ({ inventoryPage, scenarioData }, criterion: string) => {
  const actual = await inventoryPage.productEntries();
  const before = scenarioData.productsBeforeSort;
  expect(actual).toHaveLength(before.length);

  const actualNames = actual.map(({ name }) => name).sort();
  const initialNames = before.map(({ name }) => name).sort();
  expect(actualNames).toEqual(initialNames);

  if (criterion === "name ascending" || criterion === "name descending") {
    const collator = new Intl.Collator("en-US", { sensitivity: "base" });
    const expectedNames = before.map(({ name }) => name).sort(collator.compare);
    if (criterion === "name descending") expectedNames.reverse();
    expect(actual.map(({ name }) => name)).toEqual(expectedNames);
    return;
  }

  const prices = actual.map(({ price }) => price);
  const isAscending = criterion === "price ascending";
  for (let index = 1; index < prices.length; index += 1) {
    expect(isAscending ? prices[index] >= prices[index - 1] : prices[index] <= prices[index - 1]).toBe(true);
  }
});

When("details for product {string} are opened", async ({ appNavigation, inventoryPage, scenarioData }, productName: string) => {
  const product = (await inventoryPage.productEntries()).find(({ name }) => name === productName);
  if (!product) throw new Error(`Product not found in inventory: ${productName}`);
  scenarioData.selectedProduct = product;
  await appNavigation.openProductDetails(productName);
});

When("product details for {string} are opened from the product name", async (
  { appNavigation, inventoryPage, scenarioData },
  productName: string,
) => {
  const product = (await inventoryPage.productEntries()).find(({ name }) => name === productName);
  if (!product) throw new Error(`Product not found in inventory: ${productName}`);
  scenarioData.selectedProduct = product;
  await appNavigation.openProductDetailsFromName(productName);
});

Then("the product details match the selected catalog entry", async ({ productDetailsPage, scenarioData }) => {
  const expected = scenarioData.selectedProduct;
  if (!expected) throw new Error("No product was selected from the inventory");
  await expect(productDetailsPage.productName()).toHaveText(expected.name);
  expect(await productDetailsPage.productEntry()).toEqual(expected);
});

When("the product listing is reopened", async ({ appNavigation }) => {
  await appNavigation.returnToInventory();
});

Then("the selected product details are displayed again", async ({ productDetailsPage, scenarioData }) => {
  const expected = scenarioData.selectedProduct;
  if (!expected) throw new Error("No product was selected from the inventory");
  await expect(productDetailsPage.productName()).toHaveText(expected.name);
});