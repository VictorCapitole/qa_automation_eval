import type { Page } from "@playwright/test";
import { checkoutSelectors } from "../selectors/products.selectors";

export type CheckoutFormData = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutInformationPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = checkoutSelectors(page);
  }

  async submit(data: CheckoutFormData, missingField?: keyof CheckoutFormData): Promise<void> {
    if (missingField !== "firstName") await this.selectors.firstName.fill(data.firstName);
    if (missingField !== "lastName") await this.selectors.lastName.fill(data.lastName);
    if (missingField !== "postalCode") await this.selectors.postalCode.fill(data.postalCode);
    await this.selectors.continueButton.click();
    if (missingField) {
      await this.selectors.formError.waitFor({ state: "visible" });
    } else {
      await this.page.waitForURL(/\/checkout-step-two\.html$/);
      await this.selectors.orderRows.first().waitFor({ state: "visible" });
    }
  }

  async submitForEmptyCart(data: CheckoutFormData): Promise<void> {
    await this.selectors.firstName.fill(data.firstName);
    await this.selectors.lastName.fill(data.lastName);
    await this.selectors.postalCode.fill(data.postalCode);
    await this.selectors.continueButton.click();
    await this.page.waitForURL(/\/checkout-step-two\.html$/);
  }

  async cancel(): Promise<void> {
    await this.selectors.cancelButton.click();
    await this.page.waitForURL(/\/cart\.html$/);
  }

  errorMessage() {
    return this.selectors.formError;
  }
}