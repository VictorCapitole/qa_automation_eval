# qa_automation_eval

## Assignment

Develop the following automated tests in Playwright Framework.
Keep tests focused on a single goal and reduce setup steps to the bare minimum.

FRONTEND - Create the tests you see necessary to cover the following requirements:

Req01: As a User I want to be able to Login into https://www.saucedemo.com/
Req02: As a User I want to be able to add a product to the cart
Req03: As a User I want to be able to remove a product from the cart
Req04: As a User I want to be able to complete an order

BACKEND - Automate the following scenario with the number of tests you see fit:
API: https://pokeapi.co/

Scenario:
Pikachu has two abilities.
Each Ability has a name with an associated url with expanded info on the ability,is hidden or not and it has an associated slot.
One of its abilites is shared amongst more Pokemon than the other.
Pikachu have over a 100 moves.
Pikachu shares more than 10 moves with Electabuzz.

---

## Solution

Automated tests for:

- **Frontend**: [saucedemo.com](https://www.saucedemo.com/), requirements Req01–Req04.
- **Backend**: [PokeAPI](https://pokeapi.co/), the Pikachu scenario.

Stack: Python 3.11 · Playwright · pytest · pytest-playwright · pytest-html.

## Setup

```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
python -m playwright install chromium
```

## Run

```bash
pytest                       # everything
pytest -m requirements       # only what the assignment asks for (Req01-04 + PokeAPI)
pytest -m api                # only the API tests
pytest -m regression         # only the extra regression suite
pytest --headed --slowmo 500 # watch the browser
pytest --html=report.html --self-contained-html   # HTML report
```

Expected result: all tests pass, and the known saucedemo defects are reported as `xfailed` (see [Bugs found](#bugs-found)).

CI: `.github/workflows/playwright.yml` runs the whole suite on every push and uploads the HTML report as an artifact.

## Project structure

```
pages/                    page objects (login, inventory, product, cart, checkout)
test_data.py              users, products and customer data
tests/conftest.py         shared config (saucedemo uses data-test ids, assertion timeout)
tests/frontend/
  conftest.py             session / cart seeding fixtures
  test_login.py           Req01
  test_cart.py            Req02, Req03
  test_checkout.py        Req04
  test_regression_users.py  extra: core flows for every saucedemo user
tests/api/
  conftest.py             API context; each resource is fetched once per run
  test_pikachu_abilities.py
  test_pikachu_moves.py
```

## Design decisions

**One goal per test.** Each test checks one behaviour, with an Arrange / Act / Assert layout, so a failure points to a single cause.

**Minimal setup.** Only the login tests use the login form. saucedemo keeps the session in the `session-username` cookie and the cart in `localStorage["cart-contents"]`, so the other tests seed that state directly and open the page they test:

- The add-to-cart test starts logged in on the inventory.
- The remove test starts with the product already in the cart.
- The checkout tests start on the checkout form with a filled cart.

A `sessionStorage` flag makes the cart seeding run only once, so a reload inside a test does not undo what the test did.

**API tests don't depend on volatile data.** PokeAPI grows over time, so the tests assert what the scenario states (`> 100` moves, `> 10` shared moves, one ability held by more Pokémon than the other), not today's exact numbers. Every resource is requested once per session and shared between tests. The ability tests also follow each ability `url` and check that it returns the expanded info for that same ability.

**Stable locators.** Locators use the site's `data-test` attributes (configured as Playwright's test-id attribute), not CSS classes or texts that change.

## Requirement coverage

| Requirement | Tests |
|---|---|
| Req01 Login | valid login · locked-out user · wrong password · empty username / password · inventory blocked without login |
| Req02 Add to cart | badge count · button switches to *Remove* · product listed in cart with its price · add from the product detail page |
| Req03 Remove from cart | from the cart page · from the inventory page · removing one product keeps the others |
| Req04 Complete order | confirmation message · cart emptied after order · first name / last name / postal code required · overview totals add up · no checkout with an empty cart (BUG-08) |
| PokeAPI | two abilities · name, url, is_hidden and slot per ability · unique slots · ability url returns its expanded info · one ability shared by more Pokémon · over 100 moves · more than 10 moves shared with Electabuzz |

## Out of scope

Left out on purpose, to keep the suite focused on the four requirements:

- Logout, password reset and other menu options: Req01 is about logging in.
- *Cancel* / *Continue shopping* buttons and the product sorting of `standard_user`: navigation, not part of the requested flows.
- Cart persistence across reloads and sessions: not stated in the requirements.
- PokeAPI error cases (unknown Pokémon, 404): the scenario only describes Pikachu's data.
- Visual, accessibility and performance testing.

## Bugs found

BUG-08 comes from the requirement suite (`standard_user`). The rest are not requested by the assignment: `test_regression_users.py` repeats the core flows with every user that can log in (`standard_user` is the reference). Each confirmed defect is marked `xfail(strict=True)`, so the suite stays green and the test starts failing if the defect gets fixed.

| ID | User(s) | Defect |
|---|---|---|
| BUG-01 | problem_user, error_user | *Add to cart* does nothing for some products |
| BUG-02 | problem_user, error_user | *Remove* on the inventory does nothing for some products |
| BUG-03 | problem_user | Clicking *Sauce Labs Backpack* opens the *Fleece Jacket* detail page |
| BUG-04 | problem_user, error_user | Sorting by price (low to high) does not reorder the products |
| BUG-05 | visual_user | The inventory shows random prices, so the price order is wrong |
| BUG-06 | problem_user | Typing the last name overwrites the first name field |
| BUG-06 | error_user | The last name field cannot be filled |
| BUG-07 | problem_user | The order cannot be completed (blocked at customer information) |
| BUG-07 | error_user | *Finish* does not confirm the order |
| BUG-08 | **standard_user** | Checkout is allowed with an empty cart: a $0.00 order is confirmed |
