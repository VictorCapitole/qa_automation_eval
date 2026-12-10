import type { Page } from "@playwright/test";
import { SideMenuComponent } from "../components/side-menu.component";
import { cartSelectors, productNavigationSelectors, productsSelectors } from "../selectors/products.selectors";

export class AppNavigation {
  private readonly productSelectors;
  private readonly navigationSelectors;
  private readonly cartSelectors;
  private readonly sideMenu;

  constructor(private readonly page: Page) {
    this.productSelectors = productsSelectors(page);
    this.navigationSelectors = productNavigationSelectors(page);
    this.cartSelectors = cartSelectors(page);
    this.sideMenu = new SideMenuComponent(page);
  }

  async openInventory(): Promise<void> {
    await this.page.goto("/inventory.html");
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.productSelectors.detailsImageButton(productName).click();
    await this.page.waitForURL(/\/inventory-item\.html(?:\?.*)?$/);
  }

  async openProductDetailsFromName(productName: string): Promise<void> {
    await this.productSelectors.detailsNameButton(productName).click();
    await this.page.waitForURL(/\/inventory-item\.html(?:\?.*)?$/);
  }

  async returnToInventory(): Promise<void> {
    await this.navigationSelectors.backToProducts.click();
    await this.page.waitForURL(/\/inventory\.html$/);
    await this.productSelectors.cards.first().waitFor({ state: "visible" });
  }

  async openCart(): Promise<void> {
    await this.cartSelectors.cartButton.click();
    await this.page.waitForURL(/\/cart\.html$/);
  }

  async startCheckout(): Promise<void> {
    await this.page.getByRole("button", { name: "Checkout" }).click();
    await this.page.waitForURL(/\/checkout-step-one\.html$/);
  }

  async openSideMenu(): Promise<void> {
    await this.sideMenu.open();
  }

  async closeSideMenu(): Promise<void> {
    await this.sideMenu.close();
  }

  async selectAllItems(): Promise<void> {
    await this.sideMenu.selectAllItems();
    await this.page.waitForURL(/\/inventory\.html$/);
  }

  async expandDynamicCatalog(): Promise<void> {
    await this.sideMenu.expandDynamicCatalog();
  }

  async openDynamicCatalogPage(name: string): Promise<void> {
    await this.sideMenu.selectDynamicOption(name);
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    await this.page.waitForURL(new RegExp(`/dynamic-catalog-${slug}\\.html$`));
  }

  async resetAppState(): Promise<void> {
    await this.sideMenu.resetAppState();
  }

  async openEmptyCart(): Promise<void> {
    await this.openCart();
  }
}