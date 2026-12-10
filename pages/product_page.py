from playwright.sync_api import Page

from test_data import Product


class ProductPage:
    """Detail page of a single product."""

    def __init__(self, page: Page):
        self.page = page
        self.name = page.get_by_test_id("inventory-item-name")
        self.add_button = page.get_by_test_id("add-to-cart")
        self.remove_button = page.get_by_test_id("remove")
        self.cart_badge = page.get_by_test_id("shopping-cart-badge")

    def open(self, product: Product):
        self.page.goto(f"/inventory-item.html?id={product.id}")
        return self
