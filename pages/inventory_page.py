from playwright.sync_api import Page

from test_data import Product


class InventoryPage:
    URL = "/inventory.html"

    def __init__(self, page: Page):
        self.page = page
        self.title = page.get_by_test_id("title")
        self.cart_badge = page.get_by_test_id("shopping-cart-badge")
        self.sort = page.get_by_test_id("product-sort-container")
        self.prices = page.get_by_test_id("inventory-item-price")

    def open(self):
        self.page.goto(self.URL)
        return self

    def add_button(self, product: Product):
        return self.page.get_by_test_id(f"add-to-cart-{product.slug}")

    def remove_button(self, product: Product):
        return self.page.get_by_test_id(f"remove-{product.slug}")

    def add_to_cart(self, product: Product):
        self.add_button(product).click()

    def remove_from_cart(self, product: Product):
        self.remove_button(product).click()

    def open_product(self, product: Product):
        self.page.get_by_test_id(f"item-{product.id}-title-link").click()
