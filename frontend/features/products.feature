Feature: Products

  @FE-PROD-001
  Scenario: FE-PROD-001 product inventory displays product details and actions
    Given the product inventory is open
    Then the product catalog is displayed with actionable entries

  @FE-PROD-SORT
  Scenario Outline: <caseId> sorting orders the complete catalog by <criterion>
    Given the product inventory is open
    When the catalog is sorted by "<option>"
    Then the full product catalog is ordered by "<criterion>"

    Examples:
      | caseId      | option              | criterion        |
      | FE-PROD-002 | Name (A to Z)       | name ascending   |
      | FE-PROD-003 | Name (Z to A)       | name descending  |
      | FE-PROD-004 | Price (low to high) | price ascending  |
      | FE-PROD-005 | Price (high to low) | price descending |

  @FE-PROD-006
  Scenario: FE-PROD-006 product detail opened from the image matches the inventory entry
    Given the product inventory is open
    When details for product "Sauce Labs Backpack" are opened
    Then the product details match the selected catalog entry

  @FE-PROD-008
  Scenario: FE-PROD-008 product detail can be opened from the product name
    Given the product inventory is open
    When product details for "Sauce Labs Backpack" are opened from the product name
    Then the product details match the selected catalog entry

  @FE-PROD-007
  Scenario: FE-PROD-007 product details can be reopened after returning to inventory
    Given the product inventory is open
    When details for product "Sauce Labs Backpack" are opened
    And the product listing is reopened
    And details for product "Sauce Labs Backpack" are opened
    Then the selected product details are displayed again