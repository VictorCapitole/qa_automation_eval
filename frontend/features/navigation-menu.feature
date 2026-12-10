Feature: Navigation Menu

  @FE-NAV-001
  Scenario: FE-NAV-001 navigation menu can be opened and closed
    Given the product inventory is open
    When the navigation menu is opened
    Then the navigation menu is open
    When the menu close control is selected
    Then the navigation menu is closed

  @FE-NAV-002
  Scenario: FE-NAV-002 All Items returns to the product inventory
    Given the product inventory is open
    When Dynamic Catalog page "Spinner" is opened
    And the navigation menu is opened
    And All Items is selected
    Then the inventory page is displayed

  @FE-NAV-003
  Scenario: FE-NAV-003 Dynamic Catalog exposes its supported pages
    Given the product inventory is open
    When the navigation menu is opened
    And Dynamic Catalog is expanded
    Then Dynamic Catalog options are available

  @FE-NAV-004
  Scenario: FE-NAV-004 Lazy Load displays catalog products
    Given the product inventory is open
    When Dynamic Catalog page "Lazy Load" is opened
    Then Dynamic Catalog page "Lazy Load" displays products
    When the Lazy Load catalog is scrolled to the bottom
    Then additional Lazy Load products are displayed

  @FE-NAV-005
  Scenario: FE-NAV-005 Spinner completes and displays catalog products
    Given the product inventory is open
    When Dynamic Catalog page "Spinner" is opened
    Then the loading state completes and products are displayed

  @FE-NAV-006
  Scenario: FE-NAV-006 Slider selection updates the displayed product
    Given the product inventory is open
    When Dynamic Catalog page "Slider" is opened
    And slider product "Sauce Labs Backpack" is selected
    Then the slider displays product "Sauce Labs Backpack" at price "$29.99"

  @FE-NAV-007
  Scenario: FE-NAV-007 About links to the Sauce Labs website
    Given the product inventory is open
    When the navigation menu is opened
    Then About links to the Sauce Labs website

  @FE-NAV-008 @known-defect
  Scenario: FE-NAV-008 Reset App State clears the cart and resets product actions
    Given the inventory contains a product "Sauce Labs Backpack"
    When app state is reset from the navigation menu
    Then the cart counter shows 0 items
    And product "Sauce Labs Backpack" is available to add from the inventory