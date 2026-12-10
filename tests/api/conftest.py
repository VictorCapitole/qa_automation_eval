import pytest
from playwright.sync_api import APIRequestContext, Playwright

from test_data import POKEAPI_URL


@pytest.fixture(scope="session")
def api(playwright: Playwright) -> APIRequestContext:
    context = playwright.request.new_context(base_url=POKEAPI_URL)
    yield context
    context.dispose()


def get_json(api: APIRequestContext, path: str) -> dict:
    response = api.get(path)
    assert response.ok, f"GET {response.url} -> {response.status}"
    return response.json()


# Each resource is fetched once per run and shared by the tests that read it.
@pytest.fixture(scope="session")
def pikachu(api: APIRequestContext) -> dict:
    return get_json(api, "pokemon/pikachu")


@pytest.fixture(scope="session")
def electabuzz(api: APIRequestContext) -> dict:
    return get_json(api, "pokemon/electabuzz")


@pytest.fixture(scope="session")
def pikachu_ability_details(api: APIRequestContext, pikachu: dict) -> list:
    """Expanded info of each ability, fetched from the url that the Pikachu resource links."""
    return [get_json(api, entry["ability"]["url"]) for entry in pikachu["abilities"]]
