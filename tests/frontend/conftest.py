"""Fixtures that skip the UI wherever the UI is not what the test is about.

saucedemo keeps the session in the `session-username` cookie and the cart in
localStorage (`cart-contents`, a JSON list of product ids). Seeding both directly
lets cart and checkout tests start on the page they test, with no login clicks.
Only the login tests go through the login form.
"""
import json

import pytest
from playwright.sync_api import BrowserContext, Page

from test_data import SAUCEDEMO_URL, STANDARD_USER


@pytest.fixture
def user(request) -> str:
    """Logged-in user. Override with @pytest.mark.parametrize("user", [...], indirect=True)."""
    return getattr(request, "param", STANDARD_USER)


@pytest.fixture
def cart(request) -> list:
    """Products already in the cart. Override with @pytest.mark.parametrize("cart", [[...]], indirect=True)."""
    return getattr(request, "param", [])


@pytest.fixture
def logged_in_page(context: BrowserContext, page: Page, user: str, cart: list) -> Page:
    context.add_cookies([{"name": "session-username", "value": user, "url": SAUCEDEMO_URL}])
    if cart:
        ids = json.dumps([product.id for product in cart])
        # Init scripts run on every navigation; the sessionStorage flag seeds the cart only once,
        # so later changes made by the test (remove, checkout) are not overwritten on reload.
        context.add_init_script(
            "if (!sessionStorage.getItem('cart-seeded')) {"
            f"  localStorage.setItem('cart-contents', '{ids}');"
            "  sessionStorage.setItem('cart-seeded', '1');"
            "}"
        )
    return page
