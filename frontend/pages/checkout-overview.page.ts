import type { Locator, Page } from "@playwright/test";
import { checkoutSelectors } from "../selectors/products.selectors";

export type OrderLine = {
  name: string;
  price: number;
};

export class CheckoutOverviewPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = checkoutSelectors(page);
  }

  async orderLines(): Promise<OrderLine[]> {
    const count = await this.selectors.orderRows.count();
    const lines: OrderLine[] = [];

    for (let index = 0; index < count; index += 1) {
      const row = this.selectors.orderRows.nth(index);
      const priceText = await row.locator(".inventory_item_price").innerText();
      lines.push({
        name: (await row.locator(".inventory_item_name").innerText()).trim(),
        price: Number(priceText.replace("$", "")),
      });
    }

    return lines;
  }

  async summaryValues(): Promise<{ subtotal: number; tax: number; total: number }> {
    return {
      subtotal: await this.readAmount(this.selectors.subtotal),
      tax: await this.readAmount(this.selectors.tax),
      total: await this.readAmount(this.selectors.total),
    };
  }

  async finish(): Promise<void> {
    await this.selectors.finishButton.click();
    await this.page.waitForURL(/\/checkout-complete\.html$/);
  }

  async attemptFinish(): Promise<void> {
    if (await this.selectors.finishButton.isEnabled()) {
      await this.selectors.finishButton.click();
    }
  }

  async cancel(): Promise<void> {
    await this.selectors.cancelButton.click();
    await this.page.waitForURL(/\/inventory\.html$/);
  }

  private async readAmount(locator: Locator): Promise<number> {
    const text = await locator.innerText();
    const match = text.match(/[\d,]+\.\d{2}/);
    if (!match) throw new Error(`Could not read currency amount from: ${text}`);
    return Number(match[0].replace(/,/g, ""));
  }
}