"""Extra regression suite (not requested): the core flows repeated for every saucedemo user.

standard_user is the reference. saucedemo ships the other users with seeded defects, so
each confirmed defect is marked xfail(strict=True) with its id from the README bug table:
the suite stays green, and a test starts failing if the defect is ever fixed.
"""
import pytest
from playwright.sync_api import Page, expect

from pages.checkout_page import CheckoutPage
from pages.inventory_page import InventoryPage
from test_data import ACCEPTED_USERS, ALL_PRODUCTS, BACKPACK, CUSTOMER

pytestmark = [pytest.mark.regression, pytest.mark.frontend]


def users(known_bugs: dict | None = None):
    """Parametrize over every accepted user, flagging the users affected by a known bug."""
    known_bugs = known_bugs or {}
    return pytest.mark.parametrize(
        "user",
        [
            pytest.param(u, marks=pytest.mark.xfail(strict=True, reason=known_bugs[u]))
            if u in known_bugs else u
            for u in ACCEPTED_USERS
        ],
        indirect=True,
    )


@users({
    "problem_user": "BUG-01: 'Add to cart' does nothing for some products",
    "error_user": "BUG-01: 'Add to cart' does nothing for some products",
})
def test_every_product_can_be_added_to_cart(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    for product in ALL_PRODUCTS:
        inventory.add_to_cart(product)

    expect(inventory.cart_badge).to_have_text(str(len(ALL_PRODUCTS)))


@users({
    "problem_user": "BUG-02: 'Remove' on the inventory does nothing for some products",
    "error_user": "BUG-02: 'Remove' on the inventory does nothing for some products",
})
@pytest.mark.parametrize("cart", [ALL_PRODUCTS], indirect=True)
def test_every_product_can_be_removed_from_inventory(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    for product in ALL_PRODUCTS:
        inventory.remove_from_cart(product)

    expect(inventory.cart_badge).to_have_count(0)


@users({"problem_user": "BUG-03: clicking Sauce Labs Backpack opens the Fleece Jacket detail page"})
def test_product_link_opens_its_own_detail_page(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    inventory.open_product(BACKPACK)

    # The URL changes before the view re-renders; wait for an element only the detail page has.
    expect(logged_in_page.get_by_test_id("back-to-products")).to_be_visible()
    expect(logged_in_page.get_by_test_id("inventory-item-name")).to_have_text(BACKPACK.name)


@users({
    "problem_user": "BUG-04: sorting by price does not reorder the products",
    "error_user": "BUG-04: sorting by price does not reorder the products",
    "visual_user": "BUG-05: inventory shows random prices, so the price order is wrong",
})
def test_sort_by_price_low_to_high(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    inventory.sort.select_option("lohi")

    prices = [float(p.lstrip("$")) for p in inventory.prices.all_inner_texts()]
    assert prices == sorted(prices), prices


@users({
    "problem_user": "BUG-06: typing the last name overwrites the first name field",
    "error_user": "BUG-06: the last name field cannot be filled",
})
@pytest.mark.parametrize("cart", [[BACKPACK]], indirect=True)
def test_checkout_form_keeps_entered_values(logged_in_page: Page):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.fill_customer(**CUSTOMER)

    expect(checkout.first_name).to_have_value(CUSTOMER["first_name"])
    expect(checkout.last_name).to_have_value(CUSTOMER["last_name"])
    expect(checkout.postal_code).to_have_value(CUSTOMER["postal_code"])


@users({
    "problem_user": "BUG-07: the order cannot be completed (blocked at customer information)",
    "error_user": "BUG-07: 'Finish' does not confirm the order",
})
@pytest.mark.parametrize("cart", [[BACKPACK]], indirect=True)
def test_order_can_be_completed(logged_in_page: Page):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.submit_customer(**CUSTOMER)
    checkout.finish_button.click()

    expect(checkout.complete_header).to_have_text("Thank you for your order!")
