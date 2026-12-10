import type { Page } from "@playwright/test";
import { authenticationSelectors } from "../selectors/authentication.selectors";

export class LoginPage {
  private readonly selectors;

  constructor(private readonly page: Page) {
    this.selectors = authenticationSelectors(page);
  }

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  async submitCredentials(username: string, password: string): Promise<void> {
    await this.selectors.username.fill(username);
    await this.selectors.password.fill(password);
    await this.selectors.loginButton.click();
  }

  async submitEmptyCredentials(): Promise<void> {
    await this.selectors.loginButton.click();
  }

  async submitUsernameOnly(username: string): Promise<void> {
    await this.selectors.username.fill(username);
    await this.selectors.loginButton.click();
  }

  errorMessage() {
    return this.selectors.errorMessage;
  }

  usernameField() {
    return this.selectors.username;
  }
}