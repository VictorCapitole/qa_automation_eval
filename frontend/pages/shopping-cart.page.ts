import type { Page } from "@playwright/test";
import { cartSelectors } from "../selectors/products.selectors";

export class ShoppingCartPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = cartSelectors(page);
  }

  async itemNames(): Promise<string[]> {
    return (await this.selectors.itemNames.allTextContents()).map((name) => name.trim());
  }

  async itemCount(): Promise<number> {
    if (await this.selectors.badge.count() === 0) return 0;
    return Number(await this.selectors.badge.innerText());
  }

  async removeProduct(name: string): Promise<void> {
    await this.selectors.rowByName(name).getByRole("button", { name: "Remove" }).click();
  }

  async open(): Promise<void> {
    await this.selectors.cartButton.click();
  }
}