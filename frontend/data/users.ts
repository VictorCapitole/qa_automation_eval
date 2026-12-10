export const users = {
  standard: {
    username: "standard_user",
    password: "secret_sauce",
  },
  locked: {
    username: "locked_out_user",
    password: "secret_sauce",
  },
  invalid: {
    username: "invalid_user",
    password: "wrong_password",
  },
} as const;

export const credentialVariants = {
  "username leading space": { username: " standard_user", password: "secret_sauce" },
  "username trailing space": { username: "standard_user ", password: "secret_sauce" },
  "username uppercase": { username: "STANDARD_USER", password: "secret_sauce" },
  "username internal space": { username: "standard user", password: "secret_sauce" },
  "password leading space": { username: "standard_user", password: " secret_sauce" },
  "password trailing space": { username: "standard_user", password: "secret_sauce " },
  "password uppercase": { username: "standard_user", password: "SECRET_SAUCE" },
  "username with symbol": { username: "standard_user!", password: "secret_sauce" },
} as const;

export const checkoutInformation = {
  firstName: "QA",
  lastName: "Automation",
  postalCode: "28001",
} as const;

export const checkoutProducts = ["Sauce Labs Backpack", "Sauce Labs Bike Light"] as const;