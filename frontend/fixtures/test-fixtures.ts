import { test as base } from "@playwright/test";
import { SideMenuComponent } from "../components/side-menu.component";
import { AppNavigation } from "../navigation/app.navigation";
import { InventoryPage } from "../pages/inventory.page";
import { LoginPage } from "../pages/login.page";
import { ProductDetailsPage } from "../pages/product-details.page";
import type { ProductEntry } from "../pages/inventory.page";
import { ShoppingCartPage } from "../pages/shopping-cart.page";
import { CheckoutInformationPage } from "../pages/checkout-information.page";
import { CheckoutOverviewPage } from "../pages/checkout-overview.page";
import { OrderConfirmationPage } from "../pages/order-confirmation.page";
import { DynamicCatalogPage } from "../pages/dynamic-catalog.page";

type ScenarioData = {
  expectedOrderItems: ProductEntry[];
  lazyCatalogProductCount?: number;
  pdfText?: string;
  productsBeforeSort: ProductEntry[];
  selectedProduct?: ProductEntry;
};

type AppFixtures = {
  appNavigation: AppNavigation;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  dynamicCatalogPage: DynamicCatalogPage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
  orderConfirmationPage: OrderConfirmationPage;
  productDetailsPage: ProductDetailsPage;
  scenarioData: ScenarioData;
  shoppingCartPage: ShoppingCartPage;
  sideMenu: SideMenuComponent;
};

export const test = base.extend<AppFixtures>({
  appNavigation: async ({ page }, use) => use(new AppNavigation(page)),
  checkoutInformationPage: async ({ page }, use) => use(new CheckoutInformationPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  dynamicCatalogPage: async ({ page }, use) => use(new DynamicCatalogPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  orderConfirmationPage: async ({ page }, use) => use(new OrderConfirmationPage(page)),
  productDetailsPage: async ({ page }, use) => use(new ProductDetailsPage(page)),
  scenarioData: async ({}, use) => use({ expectedOrderItems: [], productsBeforeSort: [] }),
  shoppingCartPage: async ({ page }, use) => use(new ShoppingCartPage(page)),
  sideMenu: async ({ page }, use) => use(new SideMenuComponent(page)),
});