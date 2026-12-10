import pytest
from playwright.sync_api import Playwright, expect


@pytest.fixture(scope="session", autouse=True)
def saucedemo_test_ids(playwright: Playwright):
    """saucedemo marks elements with data-test (Playwright's default is data-testid)."""
    playwright.selectors.set_test_id_attribute("data-test")


# saucedemo is a public demo that is sometimes slow (and performance_glitch_user is slow on
# purpose); 10s instead of the default 5s keeps assertions from flaking on network latency.
expect.set_options(timeout=10_000)
