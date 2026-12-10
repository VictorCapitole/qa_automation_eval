import type { Page } from "@playwright/test";
import { navigationMenuSelectors } from "../selectors/navigation-menu.selectors";

export class SideMenuComponent {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = navigationMenuSelectors(page);
  }

  async open(): Promise<void> {
    await this.selectors.openButton.click();
  }

  async close(): Promise<void> {
    await this.selectors.closeButton.click();
  }

  async logout(): Promise<void> {
    await this.open();
    await this.selectors.logoutButton.click();
  }

  async selectAllItems(): Promise<void> {
    await this.selectors.allItemsButton.click();
  }

  async expandDynamicCatalog(): Promise<void> {
    await this.selectors.dynamicCatalogButton.click();
  }

  async selectDynamicOption(name: string): Promise<void> {
    await this.selectors.dynamicOption(name).click();
  }

  async resetAppState(): Promise<void> {
    await this.selectors.resetAppStateButton.click();
  }

  aboutLink() {
    return this.selectors.aboutLink;
  }

  dynamicOption(name: string) {
    return this.selectors.dynamicOption(name);
  }

  closeButton() {
    return this.selectors.closeButton;
  }

  openButton() {
    return this.selectors.openButton;
  }

  logoutButton() {
    return this.selectors.logoutButton;
  }
}