"""Req04: As a User I want to be able to complete an order"""
import re

import pytest
from playwright.sync_api import Page, expect

from pages.cart_page import CartPage
from pages.checkout_page import CheckoutPage
from test_data import BACKPACK, BIKE_LIGHT, CUSTOMER

pytestmark = [pytest.mark.requirements, pytest.mark.frontend]

# Start with products already in the cart (seeded, no UI steps).
with_backpack = pytest.mark.parametrize("cart", [[BACKPACK]], indirect=True)
with_two_products = pytest.mark.parametrize("cart", [[BACKPACK, BIKE_LIGHT]], indirect=True)


@with_backpack
def test_complete_order_shows_confirmation(logged_in_page: Page):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.submit_customer(**CUSTOMER)
    checkout.finish_button.click()

    expect(checkout.complete_header).to_have_text("Thank you for your order!")


@with_backpack
def test_completed_order_empties_cart(logged_in_page: Page):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.submit_customer(**CUSTOMER)
    checkout.finish_button.click()

    expect(checkout.cart_badge).to_have_count(0)


@with_backpack
@pytest.mark.parametrize(
    "missing, message",
    [
        ("first_name", "Error: First Name is required"),
        ("last_name", "Error: Last Name is required"),
        ("postal_code", "Error: Postal Code is required"),
    ],
)
def test_checkout_requires_customer_information(logged_in_page: Page, missing, message):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.submit_customer(**{**CUSTOMER, missing: ""})

    expect(checkout.error).to_have_text(message)


@with_two_products
def test_overview_shows_correct_totals(logged_in_page: Page):
    checkout = CheckoutPage(logged_in_page).open()

    checkout.submit_customer(**CUSTOMER)

    item_total = round(sum(checkout.amount(p.price_text) for p in (BACKPACK, BIKE_LIGHT)), 2)
    expect(checkout.subtotal).to_have_text(f"Item total: ${item_total:.2f}")
    # The tax rate is not specified, so check that the total adds up instead of assuming a rate.
    tax = checkout.amount(checkout.tax.inner_text())
    expect(checkout.total).to_have_text(f"Total: ${item_total + tax:.2f}")


@pytest.mark.xfail(strict=True, reason="BUG-08: checkout is allowed with an empty cart (order of $0.00 is confirmed)")
def test_checkout_is_not_possible_with_an_empty_cart(logged_in_page: Page):
    cart = CartPage(logged_in_page).open()

    cart.checkout()

    expect(logged_in_page).to_have_url(re.compile(r"/cart\.html$"))
