from playwright.sync_api import Page

from test_data import PASSWORD


class LoginPage:
    def __init__(self, page: Page):
        self.page = page
        self.username = page.get_by_test_id("username")
        self.password = page.get_by_test_id("password")
        self.login_button = page.get_by_test_id("login-button")
        self.error = page.get_by_test_id("error")

    def open(self):
        self.page.goto("/")
        return self

    def login(self, username: str, password: str = PASSWORD):
        self.username.fill(username)
        self.password.fill(password)
        self.login_button.click()
