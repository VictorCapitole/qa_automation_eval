import type { Page } from "@playwright/test";

export const navigationMenuSelectors = (page: Page) => ({
  openButton: page.getByRole("button", { name: "Open Menu" }),
  closeButton: page.getByRole("button", { name: "Close Menu" }),
  allItemsButton: page.getByRole("button", { name: "All Items" }),
  dynamicCatalogButton: page.getByRole("button", { name: "Dynamic Catalog" }),
  aboutLink: page.getByRole("link", { name: "About" }),
  logoutButton: page.getByRole("button", { name: "Logout" }),
  resetAppStateButton: page.getByRole("button", { name: "Reset App State" }),
  dynamicOption: (name: string) => page.getByRole("button", { name, exact: true }),
});

export const dynamicCatalogSelectors = (page: Page) => ({
  loadingStatus: page.getByRole("status", { name: "Loading" }),
  productImages: page.getByRole("img", { name: /Sauce Labs|Test\.allTheThings/ }),
  sliderProductButton: (name: string) => page.getByRole("button", { name: `Show ${name}` }),
  productImage: (name: string) => page.getByRole("img", { name, exact: true }),
  price: (value: string) => page.getByText(value, { exact: true }),
});