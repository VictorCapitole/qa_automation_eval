import type { Download, Page } from "@playwright/test";
import { checkoutSelectors } from "../selectors/products.selectors";

export class OrderConfirmationPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = checkoutSelectors(page);
  }

  confirmationMessage() {
    return this.selectors.confirmationMessage;
  }

  async returnToCatalog(): Promise<void> {
    await this.selectors.backHomeButton.click();
    await this.page.waitForURL(/\/inventory\.html$/);
  }

  async downloadPdf(): Promise<Download> {
    const downloadEvent = this.page.waitForEvent("download");
    await this.selectors.downloadPdfButton.click();
    return downloadEvent;
  }
}