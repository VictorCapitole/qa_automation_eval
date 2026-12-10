import type { Page } from "@playwright/test";
import { productDetailsSelectors } from "../selectors/products.selectors";
import type { ProductEntry } from "./inventory.page";

export class ProductDetailsPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = productDetailsSelectors(page);
  }

  async productEntry(): Promise<ProductEntry> {
    const priceText = (await this.selectors.price.innerText()).trim();
    return {
      name: (await this.selectors.name.innerText()).trim(),
      description: (await this.selectors.description.innerText()).trim(),
      price: Number(priceText.replace("$", "")),
      priceText,
    };
  }

  productName() {
    return this.selectors.name;
  }

  async addProductToCart(): Promise<void> {
    await this.selectors.addToCartButton.click();
  }

  async removeProductFromCart(): Promise<void> {
    await this.selectors.removeFromCartButton.click();
  }
}