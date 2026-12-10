from playwright.sync_api import Page

from test_data import Product


class CartPage:
    URL = "/cart.html"

    def __init__(self, page: Page):
        self.page = page
        self.items = page.get_by_test_id("inventory-item")
        self.cart_badge = page.get_by_test_id("shopping-cart-badge")
        self.checkout_button = page.get_by_test_id("checkout")

    def open(self):
        self.page.goto(self.URL)
        return self

    def checkout(self):
        self.checkout_button.click()

    def item(self, product: Product):
        return self.items.filter(has_text=product.name)

    def remove(self, product: Product):
        self.page.get_by_test_id(f"remove-{product.slug}").click()
