import { expect } from "@playwright/test";
import { Given, Then, When } from "./fixtures";
import { users } from "../data/users";

When("the navigation menu is opened", async ({ appNavigation }) => {
  await appNavigation.openSideMenu();
});

When("the menu close control is selected", async ({ appNavigation }) => {
  await appNavigation.closeSideMenu();
});

When("All Items is selected", async ({ appNavigation }) => {
  await appNavigation.selectAllItems();
});

When("Dynamic Catalog is expanded", async ({ appNavigation }) => {
  await appNavigation.expandDynamicCatalog();
});

When("Dynamic Catalog page {string} is opened", async ({ appNavigation }, name: string) => {
  await appNavigation.openSideMenu();
  await appNavigation.expandDynamicCatalog();
  await appNavigation.openDynamicCatalogPage(name);
});

When("slider product {string} is selected", async ({ dynamicCatalogPage }, name: string) => {
  await dynamicCatalogPage.selectSliderProduct(name);
});

When("app state is reset from the navigation menu", async ({ appNavigation }) => {
  await appNavigation.openSideMenu();
  await appNavigation.resetAppState();
});

Then("the navigation menu is open", async ({ sideMenu }) => {
  await expect(sideMenu.closeButton()).toBeVisible();
  await expect(sideMenu.logoutButton()).toBeVisible();
});

Then("the navigation menu is closed", async ({ sideMenu }) => {
  await expect(sideMenu.openButton()).toBeVisible();
  await expect(sideMenu.closeButton()).toBeHidden();
});

Then("Dynamic Catalog options are available", async ({ sideMenu }) => {
  for (const option of ["Lazy Load", "Spinner", "Slider"]) {
    await expect(sideMenu.dynamicOption(option)).toBeVisible();
  }
});

Then("Dynamic Catalog page {string} displays products", async ({ dynamicCatalogPage }, name: string) => {
  await expect(dynamicCatalogPage.heading(name)).toBeVisible();
  await expect(dynamicCatalogPage.productImages().first()).toBeVisible();
});

When("the Lazy Load catalog is scrolled to the bottom", async ({ dynamicCatalogPage, scenarioData }) => {
  scenarioData.lazyCatalogProductCount = await dynamicCatalogPage.productImages().count();
  await dynamicCatalogPage.scrollToBottom();
});

Then("additional Lazy Load products are displayed", async ({ dynamicCatalogPage, scenarioData }) => {
  const initialCount = scenarioData.lazyCatalogProductCount ?? 0;
  await expect.poll(() => dynamicCatalogPage.productImages().count()).toBeGreaterThan(initialCount);
});

Then("the loading state completes and products are displayed", async ({ dynamicCatalogPage }) => {
  await expect(dynamicCatalogPage.loadingStatus()).toBeHidden();
  await expect(dynamicCatalogPage.productImages().first()).toBeVisible();
});

Then("the slider displays product {string} at price {string}", async ({ dynamicCatalogPage }, name: string, price: string) => {
  await expect(dynamicCatalogPage.sliderProductImage(name)).toBeVisible();
  await expect(dynamicCatalogPage.sliderProductPrice(price)).toBeVisible();
});

Then("About links to the Sauce Labs website", async ({ sideMenu }) => {
  await expect(sideMenu.aboutLink()).toHaveAttribute("href", "https://saucelabs.com/");
});

Given("the inventory contains a product {string}", async ({ loginPage, inventoryPage }, productName: string) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
  await expect(inventoryPage.productCard(productName)).toBeVisible();
  await inventoryPage.addProduct(productName);
});

Then("product {string} is available to add from the inventory", async ({ inventoryPage }, productName: string) => {
  const card = inventoryPage.productCard(productName);
  await expect(card.getByRole("button", { name: "Add to cart" })).toBeVisible();
  await expect(card.getByRole("button", { name: "Remove" })).toHaveCount(0);
});