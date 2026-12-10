from playwright.sync_api import Page


class CheckoutPage:
    STEP_ONE_URL = "/checkout-step-one.html"

    def __init__(self, page: Page):
        self.page = page
        self.first_name = page.get_by_test_id("firstName")
        self.last_name = page.get_by_test_id("lastName")
        self.postal_code = page.get_by_test_id("postalCode")
        self.continue_button = page.get_by_test_id("continue")
        self.finish_button = page.get_by_test_id("finish")
        self.error = page.get_by_test_id("error")
        self.complete_header = page.get_by_test_id("complete-header")
        self.cart_badge = page.get_by_test_id("shopping-cart-badge")
        # step two (overview)
        self.subtotal = page.get_by_test_id("subtotal-label")
        self.tax = page.get_by_test_id("tax-label")
        self.total = page.get_by_test_id("total-label")

    def open(self):
        self.page.goto(self.STEP_ONE_URL)
        return self

    def fill_customer(self, first_name: str = "", last_name: str = "", postal_code: str = ""):
        self.first_name.fill(first_name)
        self.last_name.fill(last_name)
        self.postal_code.fill(postal_code)

    def submit_customer(self, **customer):
        self.fill_customer(**customer)
        self.continue_button.click()

    @staticmethod
    def amount(label_text: str) -> float:
        """'Item total: $39.98' -> 39.98"""
        return float(label_text.rsplit("$", 1)[1])
