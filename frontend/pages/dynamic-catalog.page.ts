import type { Page } from "@playwright/test";
import { dynamicCatalogSelectors } from "../selectors/navigation-menu.selectors";

export class DynamicCatalogPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = dynamicCatalogSelectors(page);
  }

  heading(name: string) {
    return this.page.getByText(`Dynamic Catalog - ${name}`, { exact: true });
  }

  loadingStatus() {
    return this.selectors.loadingStatus;
  }

  productImages() {
    return this.selectors.productImages;
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async selectSliderProduct(name: string): Promise<void> {
    await this.selectors.sliderProductButton(name).click();
  }

  sliderProductImage(name: string) {
    return this.selectors.productImage(name);
  }

  sliderProductPrice(value: string) {
    return this.selectors.price(value);
  }
}