import type { Page } from "@playwright/test";

export const productsSelectors = (page: Page) => ({
  heading: page.getByText("Products", { exact: true }),
  cards: page.locator(".inventory_item"),
  names: page.locator(".inventory_item_name"),
  sort: page.getByRole("combobox", { name: "Sort products" }),
  cardByName: (name: string) =>
    page.locator(".inventory_item").filter({
      has: page.getByRole("button", { name: `View details for ${name}` }),
    }),
  addToCartButton: (name: string) =>
    page.locator(".inventory_item").filter({
      has: page.getByRole("button", { name: `View details for ${name}` }),
    }).getByRole("button", { name: "Add to cart" }),
  removeFromCartButton: (name: string) =>
    page.locator(".inventory_item").filter({
      has: page.getByRole("button", { name: `View details for ${name}` }),
    }).getByRole("button", { name: "Remove" }),
  detailsImageButton: (name: string) =>
    page.getByRole("button", { name: `View details for ${name}` }).filter({
      has: page.getByRole("img", { name, exact: true }),
    }),
  detailsNameButton: (name: string) =>
    page.locator(".inventory_item").filter({
      has: page.getByRole("button", { name: `View details for ${name}` }),
    }).locator(".inventory_item_name"),
});

export const productDetailsSelectors = (page: Page) => ({
  container: page.locator(".inventory_details"),
  name: page.locator(".inventory_details_name"),
  description: page.locator(".inventory_details_desc"),
  price: page.locator(".inventory_details_price"),
  addToCartButton: page.locator(".inventory_details").getByRole("button", { name: "Add to cart" }),
  removeFromCartButton: page.locator(".inventory_details").getByRole("button", { name: "Remove" }),
});

export const productNavigationSelectors = (page: Page) => ({
  backToProducts: page.getByRole("button", { name: "Back to products" }),
});

export const cartSelectors = (page: Page) => ({
  cartButton: page.locator(".shopping_cart_link"),
  badge: page.locator(".shopping_cart_badge"),
  rows: page.locator(".cart_item"),
  rowByName: (name: string) =>
    page.locator(".cart_item").filter({ has: page.getByText(name, { exact: true }) }),
  itemNames: page.locator(".cart_item .inventory_item_name"),
});

export const checkoutSelectors = (page: Page) => ({
  firstName: page.getByRole("textbox", { name: "First Name" }),
  lastName: page.getByRole("textbox", { name: "Last Name" }),
  postalCode: page.getByRole("textbox", { name: "Zip/Postal Code" }),
  continueButton: page.getByRole("button", { name: "Continue" }),
  cancelButton: page.getByRole("button", { name: "Cancel" }),
  formError: page.getByRole("alert"),
  orderRows: page.locator(".cart_item"),
  subtotal: page.locator(".summary_subtotal_label"),
  tax: page.locator(".summary_tax_label"),
  total: page.locator(".summary_total_label"),
  finishButton: page.getByRole("button", { name: "Finish" }),
  backHomeButton: page.getByRole("button", { name: "Back Home" }),
  confirmationMessage: page.getByText("Thank you for your order!", { exact: true }),
  downloadPdfButton: page.getByRole("button", { name: "Generate PDF order" }),
});