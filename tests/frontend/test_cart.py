"""Req02: add a product to the cart.  Req03: remove a product from the cart."""
import pytest
from playwright.sync_api import Page, expect

from pages.cart_page import CartPage
from pages.inventory_page import InventoryPage
from pages.product_page import ProductPage
from test_data import BACKPACK, BIKE_LIGHT

pytestmark = [pytest.mark.requirements, pytest.mark.frontend]


# --- Req02: add a product to the cart ---------------------------------------------------

def test_add_product_updates_cart_badge(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    inventory.add_to_cart(BACKPACK)

    expect(inventory.cart_badge).to_have_text("1")


def test_add_product_switches_button_to_remove(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    inventory.add_to_cart(BACKPACK)

    expect(inventory.remove_button(BACKPACK)).to_be_visible()


def test_added_product_is_listed_in_cart_with_its_price(logged_in_page: Page):
    InventoryPage(logged_in_page).open().add_to_cart(BACKPACK)

    cart = CartPage(logged_in_page).open()

    expect(cart.items).to_have_count(1)
    expect(cart.item(BACKPACK)).to_contain_text(BACKPACK.price_text)


def test_add_product_from_its_detail_page(logged_in_page: Page):
    product = ProductPage(logged_in_page).open(BACKPACK)

    product.add_button.click()

    expect(product.cart_badge).to_have_text("1")
    expect(product.remove_button).to_be_visible()


# --- Req03: remove a product from the cart ------------------------------------------------

@pytest.mark.parametrize("cart", [[BACKPACK]], indirect=True)
def test_remove_product_from_cart_page(logged_in_page: Page):
    cart = CartPage(logged_in_page).open()

    cart.remove(BACKPACK)

    expect(cart.items).to_have_count(0)
    expect(cart.cart_badge).to_have_count(0)


@pytest.mark.parametrize("cart", [[BACKPACK, BIKE_LIGHT]], indirect=True)
def test_removing_one_product_keeps_the_others(logged_in_page: Page):
    cart = CartPage(logged_in_page).open()

    cart.remove(BACKPACK)

    expect(cart.items).to_have_count(1)
    expect(cart.item(BIKE_LIGHT)).to_be_visible()
    expect(cart.cart_badge).to_have_text("1")


@pytest.mark.parametrize("cart", [[BACKPACK]], indirect=True)
def test_remove_product_from_inventory_page(logged_in_page: Page):
    inventory = InventoryPage(logged_in_page).open()

    inventory.remove_from_cart(BACKPACK)

    expect(inventory.cart_badge).to_have_count(0)
    expect(inventory.add_button(BACKPACK)).to_be_visible()
