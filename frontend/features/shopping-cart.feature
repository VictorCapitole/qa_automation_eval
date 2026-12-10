Feature: Shopping Cart

  @FE-CART-001 @Req02
  Scenario: FE-CART-001 a product can be added from the inventory
    Given the product inventory is open
    When product "Sauce Labs Backpack" is added from the inventory
    And the cart is opened
    Then the cart counter shows 1 items
    And the cart contains product "Sauce Labs Backpack"

  @FE-CART-002 @Req02
  Scenario: FE-CART-002 a product can be added from its details
    Given the product inventory is open
    When details for product "Sauce Labs Backpack" are opened
    And the product is added from its details
    And the cart is opened
    Then the cart counter shows 1 items
    And the cart contains product "Sauce Labs Backpack"

  @FE-CART-003 @Req03
  Scenario: FE-CART-003 a product can be removed from the inventory
    Given the product inventory is open
    When product "Sauce Labs Backpack" is added from the inventory
    And product "Sauce Labs Backpack" is removed from the inventory
    And the cart is opened
    Then the cart is empty

  @FE-CART-004 @Req03
  Scenario: FE-CART-004 a product can be removed directly from the cart
    Given the product inventory is open
    When product "Sauce Labs Backpack" is added from the inventory
    And the cart is opened
    And product "Sauce Labs Backpack" is removed from the cart
    Then the cart is empty

  @FE-CART-005 @Req03
  Scenario: FE-CART-005 removing one product preserves the other cart items
    Given the inventory contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When the cart is opened
    And product "Sauce Labs Backpack" is removed from the cart
    Then the cart contains only product "Sauce Labs Bike Light"

  @FE-CART-006 @Req03
  Scenario: FE-CART-006 removing the last remaining product empties the cart
    Given the inventory contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When the cart is opened
    And product "Sauce Labs Backpack" is removed from the cart
    And product "Sauce Labs Bike Light" is removed from the cart
    Then the cart is empty

  @FE-CART-007 @Req02
  Scenario: FE-CART-007 multiple products are added with a matching cart count
    Given the inventory contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When the cart is opened
    Then the cart contains products "Sauce Labs Backpack" and "Sauce Labs Bike Light"

  @FE-CART-008 @Req03
  Scenario: FE-CART-008 a product can be removed from its details
    Given the product inventory is open
    When details for product "Sauce Labs Backpack" are opened
    And the product is added from its details
    And the product is removed from its details
    And the cart is opened
    Then the cart is empty

  @FE-CART-011
  Scenario: FE-CART-011 the cart persists after reloading the inventory
    Given the product inventory is open
    When product "Sauce Labs Backpack" is added from the inventory
    And the authenticated page is reloaded
    Then the cart counter shows 1 items
    When the cart is opened
    Then the cart contains product "Sauce Labs Backpack"