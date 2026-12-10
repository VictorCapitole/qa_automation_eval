import type { Page } from "@playwright/test";
import { productsSelectors } from "../selectors/products.selectors";

export type ProductEntry = {
  name: string;
  description: string;
  price: number;
  priceText: string;
};

export class InventoryPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = productsSelectors(page);
  }

  heading() {
    return this.selectors.heading;
  }

  async productEntries(): Promise<ProductEntry[]> {
    const count = await this.selectors.cards.count();
    const entries: ProductEntry[] = [];

    for (let index = 0; index < count; index += 1) {
      const card = this.selectors.cards.nth(index);
      const priceText = await card.locator(".inventory_item_price").innerText();
      entries.push({
        name: (await card.locator(".inventory_item_name").innerText()).trim(),
        description: (await card.locator(".inventory_item_desc").innerText()).trim(),
        price: Number(priceText.replace("$", "")),
        priceText: priceText.trim(),
      });
    }

    return entries;
  }

  async sortBy(option: string): Promise<void> {
    await this.selectors.sort.selectOption({ label: option });
  }

  async addProduct(name: string): Promise<void> {
    await this.selectors.addToCartButton(name).click();
  }

  async removeProduct(name: string): Promise<void> {
    await this.selectors.removeFromCartButton(name).click();
  }

  productCard(name: string) {
    return this.selectors.cardByName(name);
  }
}