Feature: Checkout

  @FE-CHECK-001 @Req04
  Scenario: FE-CHECK-001 checkout summary calculates products, tax, and total
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And valid checkout information is submitted
    Then the order summary matches the selected products and totals

  @FE-CHECK-002 @Req04
  Scenario: FE-CHECK-002 a two-product order is completed and the cart is cleared
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And valid checkout information is submitted
    And the order is placed
    Then the order confirmation is displayed and the cart is empty

  @FE-CHECK-003 @Req04
  Scenario: FE-CHECK-003 the order PDF contains the completed order data
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And valid checkout information is submitted
    And the order is placed
    And the order confirmation PDF is downloaded
    Then the downloaded PDF contains the selected order details

  @FE-CHECK-REQUIRED
  Scenario Outline: <caseId> checkout rejects a missing required field
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And checkout information is submitted with "<field>" missing
    Then the checkout rejects the missing "<field>"

    Examples:
      | caseId       | field       |
      | FE-CHECK-004 | first name  |
      | FE-CHECK-005 | last name   |
      | FE-CHECK-006 | postal code |

  @FE-CHECK-007
  Scenario: FE-CHECK-007 cancelling checkout preserves cart contents
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And checkout is cancelled
    Then the cart retains the checkout products

  @FE-CHECK-008
  Scenario: FE-CHECK-008 cancelling checkout from the summary preserves the cart
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And valid checkout information is submitted
    And checkout is cancelled from the summary
    And the cart is opened
    Then the cart retains the checkout products

  @FE-CHECK-009
  Scenario: FE-CHECK-009 the completed order can return to the catalog
    Given the checkout cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When checkout is started
    And valid checkout information is submitted
    And the order is placed
    And the completed order returns to the catalog
    Then the inventory page is displayed

  @FE-CHECK-010 @known-defect
  Scenario: FE-CHECK-010 an empty cart cannot complete an order
    Given an authenticated empty cart is open
    When checkout is attempted with an empty cart
    And checkout completion is attempted with an empty cart
    Then the empty-cart order is blocked