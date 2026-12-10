Feature: Authentication

  @FE-AUTH-001 @Req01
  Scenario: FE-AUTH-001 valid credentials open the inventory
    Given the login page is open
    When valid credentials are submitted
    Then the inventory page is displayed

  @FE-AUTH-002
  Scenario: FE-AUTH-002 invalid credentials are rejected
    Given the login page is open
    When invalid credentials are submitted
    Then the authentication error "Username and password do not match any user in this service" is displayed

  @FE-AUTH-003
  Scenario: FE-AUTH-003 locked accounts cannot sign in
    Given the login page is open
    When credentials for a locked account are submitted
    Then the authentication error "Sorry, this user has been locked out" is displayed

  @FE-AUTH-004
  Scenario: FE-AUTH-004 username is required
    Given the login page is open
    When credentials are submitted without a username
    Then the authentication error "Username is required" is displayed

  @FE-AUTH-005
  Scenario: FE-AUTH-005 password is required
    Given the login page is open
    When credentials are submitted without a password
    Then the authentication error "Password is required" is displayed

  @FE-AUTH-006 @Req01
  Scenario: FE-AUTH-006 an authenticated session can be ended
    Given an authenticated session exists
    When the session is ended
    Then the login page is displayed

  @FE-AUTH-007
  Scenario: FE-AUTH-007 protected inventory cannot be accessed without authentication
    Given the login page is open
    When the inventory route is opened directly
    Then the login page is displayed

  @FE-AUTH-VARIANTS
  Scenario Outline: <caseId> altered credential formats are rejected
    Given the login page is open
    When credential variant "<variant>" is submitted
    Then the authentication error "Username and password do not match any user in this service" is displayed

    Examples:
      | caseId           | variant                  |
      | FE-AUTH-008-01   | username leading space   |
      | FE-AUTH-008-02   | username trailing space  |
      | FE-AUTH-008-03   | username uppercase       |
      | FE-AUTH-008-04   | username internal space  |
      | FE-AUTH-008-05   | password leading space   |
      | FE-AUTH-008-06   | password trailing space  |
      | FE-AUTH-008-07   | password uppercase       |
      | FE-AUTH-008-08   | username with symbol     |

  @FE-AUTH-009
  Scenario: FE-AUTH-009 an authenticated session remains active after reload
    Given an authenticated session exists
    When the authenticated page is reloaded
    Then the inventory page is displayed