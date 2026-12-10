# SauceDemo Frontend Tests

This is my individual QA automation assessment.

**Author:** Carlos  
**GitHub:** CARLOSDROV  
**Date:** December 10, 2026

This folder contains the automated checks for the SauceDemo shopping experience. The tests cover signing in, browsing products, using the cart, completing an order, and using the navigation menu.

## Test Setup

Most successful shopping journeys use `standard_user`, SauceDemo's regular test account. We expect everyday shopping actions to work for this account. The locked account is used only to check that blocked users cannot sign in.

Each test starts with a fresh browser session and prepares what it needs. Cart tests add their own products. Checkout tests use two products so the order summary and total can be checked together. Tests do not depend on another test having run first.

## Required Tests

The original requirements are marked with `@Req01` to `@Req04` in the feature files:

- **Req01, sign in:** [Authentication](features/authentication.feature). `FE-AUTH-001` checks a successful login; the same feature also covers rejected credentials, logout, and access without signing in.
- **Req02, add a product:** [Shopping Cart](features/shopping-cart.feature). `FE-CART-001` adds from the product list, `FE-CART-002` adds from product details, and `FE-CART-007` checks adding two products.
- **Req03, remove a product:** [Shopping Cart](features/shopping-cart.feature). `FE-CART-003`, `FE-CART-004`, `FE-CART-005`, `FE-CART-006`, and `FE-CART-008` cover removal from the list, cart, and product details, including keeping other items and emptying the cart.
- **Req04, complete an order:** [Checkout](features/checkout.feature). `FE-CHECK-001` checks the order summary, `FE-CHECK-002` completes an order, and `FE-CHECK-003` checks the downloaded order PDF.

Other checks cover all four product sort options, product details, required checkout fields, cancellation, and the menu's Lazy Load, Spinner, and Slider pages.

This iteration does not cover adding a removed item again (`CART-09`), a one-product checkout (`CHK-01`), or automatic Slider rotation (`NAV-06`).

## Issues Found

Two checks reproduce issues while signed in as `standard_user`:

- `FE-CHECK-010`: the site allows an order to be completed with an empty cart.
- `FE-NAV-008`: **Reset App State** clears the cart count, but the Backpack still shows **Remove** instead of **Add to cart**.

Both are marked `@known-defect`, so their failures are reported rather than hidden. The form also accepts numbers or symbols in names and letters in the postal code; this is noted, but not treated as a defect because no format rules were provided.

## Run the Tests

From this folder, install the dependencies and Chromium once, then run the suite:

```bash
npm ci
npx playwright install chromium
npm test
```

To run one case, use its tag. For example, `npm test -- --grep @FE-CHECK-003`. Tests run without opening a browser by default.