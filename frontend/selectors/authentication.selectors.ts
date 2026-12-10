import type { Page } from "@playwright/test";

export const authenticationSelectors = (page: Page) => ({
  username: page.getByRole("textbox", { name: "Username" }),
  password: page.getByRole("textbox", { name: "Password" }),
  loginButton: page.getByRole("button", { name: "Login" }),
  errorMessage: page.getByRole("alert"),
});