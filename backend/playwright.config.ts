import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 4,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "reports/playwright", open: "never" }]],
  use: {
    baseURL: "https://pokeapi.co/api/v2/",
    ignoreHTTPSErrors: true,
    trace: "retain-on-failure",
  },
});