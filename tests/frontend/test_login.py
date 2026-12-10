"""Req01: As a User I want to be able to Login into https://www.saucedemo.com/"""
import re

import pytest
from playwright.sync_api import Page, expect

from pages.inventory_page import InventoryPage
from pages.login_page import LoginPage
from test_data import LOCKED_OUT_USER, PASSWORD, STANDARD_USER

pytestmark = [pytest.mark.requirements, pytest.mark.frontend]


@pytest.fixture
def login_page(page: Page) -> LoginPage:
    return LoginPage(page).open()


def test_login_with_valid_credentials_opens_inventory(login_page: LoginPage):
    login_page.login(STANDARD_USER, PASSWORD)

    expect(login_page.page).to_have_url(re.compile(r"/inventory\.html$"))
    expect(InventoryPage(login_page.page).title).to_have_text("Products")


def test_login_with_locked_out_user_is_rejected(login_page: LoginPage):
    login_page.login(LOCKED_OUT_USER, PASSWORD)

    expect(login_page.error).to_have_text("Epic sadface: Sorry, this user has been locked out.")


def test_login_with_wrong_password_is_rejected(login_page: LoginPage):
    login_page.login(STANDARD_USER, "wrong_password")

    expect(login_page.error).to_have_text(
        "Epic sadface: Username and password do not match any user in this service"
    )


@pytest.mark.parametrize(
    "username, password, message",
    [
        ("", PASSWORD, "Epic sadface: Username is required"),
        (STANDARD_USER, "", "Epic sadface: Password is required"),
    ],
    ids=["empty-username", "empty-password"],
)
def test_login_requires_both_fields(login_page: LoginPage, username, password, message):
    login_page.login(username, password)

    expect(login_page.error).to_have_text(message)


def test_inventory_is_not_reachable_without_login(page: Page):
    page.goto(InventoryPage.URL)

    expect(LoginPage(page).error).to_have_text(
        "Epic sadface: You can only access '/inventory.html' when you are logged in."
    )
