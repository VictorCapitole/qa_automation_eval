"""Static test data shared by the suites."""
from dataclasses import dataclass

SAUCEDEMO_URL = "https://www.saucedemo.com"
POKEAPI_URL = "https://pokeapi.co/api/v2/"

PASSWORD = "secret_sauce"
STANDARD_USER = "standard_user"
LOCKED_OUT_USER = "locked_out_user"
# Users that can log in; each one ships with different seeded behaviour.
ACCEPTED_USERS = ["standard_user", "problem_user", "performance_glitch_user", "error_user", "visual_user"]


@dataclass(frozen=True)
class Product:
    id: int      # id saucedemo stores in localStorage "cart-contents"
    name: str
    slug: str    # suffix of the add-to-cart / remove data-test ids

    @property
    def price_text(self) -> str:
        return PRICES[self.slug]


PRICES = {
    "sauce-labs-backpack": "$29.99",
    "sauce-labs-bike-light": "$9.99",
    "sauce-labs-bolt-t-shirt": "$15.99",
    "sauce-labs-fleece-jacket": "$49.99",
    "sauce-labs-onesie": "$7.99",
    "test.allthethings()-t-shirt-(red)": "$15.99",
}

BACKPACK = Product(4, "Sauce Labs Backpack", "sauce-labs-backpack")
BIKE_LIGHT = Product(0, "Sauce Labs Bike Light", "sauce-labs-bike-light")
ALL_PRODUCTS = [
    BIKE_LIGHT,
    Product(1, "Sauce Labs Bolt T-Shirt", "sauce-labs-bolt-t-shirt"),
    Product(2, "Sauce Labs Onesie", "sauce-labs-onesie"),
    Product(3, "Test.allTheThings() T-Shirt (Red)", "test.allthethings()-t-shirt-(red)"),
    BACKPACK,
    Product(5, "Sauce Labs Fleece Jacket", "sauce-labs-fleece-jacket"),
]

CUSTOMER = {"first_name": "Ana", "last_name": "Tester", "postal_code": "28001"}
