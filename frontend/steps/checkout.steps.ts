import { readFile } from "node:fs/promises";
import { expect } from "@playwright/test";
import { Given, Then, When } from "./fixtures";
import { checkoutInformation, users } from "../data/users";
import { extractPdfText } from "../support/pdf-reader";

Given("the checkout cart contains products {string} and {string}", async (
  { loginPage, inventoryPage, scenarioData },
  firstProduct: string,
  secondProduct: string,
) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
    await expect(inventoryPage.productCard(firstProduct)).toBeVisible();
  const entries = await inventoryPage.productEntries();
  scenarioData.expectedOrderItems = entries.filter(({ name }) => name === firstProduct || name === secondProduct);
  expect(scenarioData.expectedOrderItems).toHaveLength(2);
  await inventoryPage.addProduct(firstProduct);
  await inventoryPage.addProduct(secondProduct);
});

When("checkout is started", async ({ appNavigation }) => {
  await appNavigation.openCart();
  await appNavigation.startCheckout();
});

When("valid checkout information is submitted", async ({ checkoutInformationPage }) => {
  await checkoutInformationPage.submit(checkoutInformation);
});

When("checkout information is submitted with {string} missing", async (
  { checkoutInformationPage },
  missingField: string,
) => {
  const fieldKeys: Record<string, keyof typeof checkoutInformation> = {
    "first name": "firstName",
    "last name": "lastName",
    "postal code": "postalCode",
  };
  const fieldKey = fieldKeys[missingField.toLowerCase()];
  if (!fieldKey) throw new Error(`Unknown checkout field: ${missingField}`);
  await checkoutInformationPage.submit(checkoutInformation, fieldKey);
});

When("the order is placed", async ({ checkoutOverviewPage }) => {
  await checkoutOverviewPage.finish();
});

When("checkout is cancelled", async ({ checkoutInformationPage }) => {
  await checkoutInformationPage.cancel();
});

When("checkout is cancelled from the summary", async ({ checkoutOverviewPage }) => {
  await checkoutOverviewPage.cancel();
});

When("the completed order returns to the catalog", async ({ orderConfirmationPage }) => {
  await orderConfirmationPage.returnToCatalog();
});

When("checkout is attempted with an empty cart", async ({ appNavigation, checkoutInformationPage }) => {
  await appNavigation.startCheckout();
  await checkoutInformationPage.submitForEmptyCart(checkoutInformation);
});

When("the order confirmation PDF is downloaded", async ({ orderConfirmationPage, scenarioData }) => {
  const download = await orderConfirmationPage.downloadPdf();
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  const path = await download.path();
  if (!path) throw new Error("The order confirmation PDF was not saved to a temporary path");
  scenarioData.pdfText = await extractPdfText(await readFile(path));
});

Then("the order summary matches the selected products and totals", async ({ checkoutOverviewPage, scenarioData }) => {
  const expectedItems = scenarioData.expectedOrderItems;
  const actualLines = await checkoutOverviewPage.orderLines();
  expect(actualLines.map(({ name }) => name)).toEqual(expectedItems.map(({ name }) => name));
  expect(actualLines.map(({ price }) => price)).toEqual(expectedItems.map(({ price }) => price));

  const subtotalCents = expectedItems.reduce((sum, item) => sum + Math.round(item.price * 100), 0);
  const expectedTaxCents = Math.round(subtotalCents * 0.08);
  const actual = await checkoutOverviewPage.summaryValues();
  expect(Math.round(actual.subtotal * 100)).toBe(subtotalCents);
  expect(Math.round(actual.tax * 100)).toBe(expectedTaxCents);
  expect(Math.round(actual.total * 100)).toBe(subtotalCents + expectedTaxCents);
});

Then("the checkout rejects the missing {string}", async ({ checkoutInformationPage }, field: string) => {
  const messages: Record<string, string> = {
    "first name": "First Name is required",
    "last name": "Last Name is required",
    "postal code": "Postal Code is required",
  };
  const message = messages[field.toLowerCase()];
  if (!message) throw new Error(`No required-field message configured for: ${field}`);
  await expect(checkoutInformationPage.errorMessage()).toContainText(message);
});

Then("the order confirmation is displayed and the cart is empty", async ({
  appNavigation,
  orderConfirmationPage,
  page,
  shoppingCartPage,
}) => {
  await expect(orderConfirmationPage.confirmationMessage()).toBeVisible();
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(0);
  await appNavigation.openCart();
  await expect.poll(() => shoppingCartPage.itemNames()).toEqual([]);
  await expect(page).toHaveURL(/\/cart\.html$/);
});

Then("the downloaded PDF contains the selected order details", async ({ scenarioData }) => {
  const text = scenarioData.pdfText;
  if (!text) throw new Error("No order PDF text was extracted");
  const normalizedText = text.toLowerCase();
  const subtotalCents = scenarioData.expectedOrderItems.reduce(
    (sum, item) => sum + Math.round(item.price * 100),
    0,
  );
  const taxCents = Math.round(subtotalCents * 0.08);

  for (const item of scenarioData.expectedOrderItems) {
    expect(normalizedText).toContain(item.name.toLowerCase());
    expect(normalizedText).toContain(item.price.toFixed(2));
  }
  expect(normalizedText).toContain(checkoutInformation.firstName.toLowerCase());
  expect(normalizedText).toContain(checkoutInformation.lastName.toLowerCase());
  expect(normalizedText).toContain(checkoutInformation.postalCode);
  expect(normalizedText).toContain((subtotalCents / 100).toFixed(2));
  expect(normalizedText).toContain((taxCents / 100).toFixed(2));
  expect(normalizedText).toContain(((subtotalCents + taxCents) / 100).toFixed(2));
});

Then("the cart retains the checkout products", async ({ shoppingCartPage, scenarioData }) => {
  const names = await shoppingCartPage.itemNames();
  expect(names).toEqual(scenarioData.expectedOrderItems.map(({ name }) => name));
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(scenarioData.expectedOrderItems.length);
});

Given("an authenticated empty cart is open", async ({ loginPage, inventoryPage, appNavigation, shoppingCartPage }) => {
  await loginPage.open();
  await loginPage.submitCredentials(users.standard.username, users.standard.password);
  await expect(inventoryPage.heading()).toBeVisible();
  await appNavigation.openEmptyCart();
  await expect.poll(() => shoppingCartPage.itemCount()).toBe(0);
});

When("checkout completion is attempted with an empty cart", async ({ checkoutOverviewPage }) => {
  await checkoutOverviewPage.attemptFinish();
});

Then("the empty-cart order is blocked", async ({ page }) => {
  await expect(page).not.toHaveURL(/\/checkout-complete\.html$/);
});