import { mergeTests } from "@playwright/test";
import { createBdd, test as testWithBdd } from "playwright-bdd";
import { test as testWithAppFixtures } from "../fixtures/test-fixtures";

export const test = mergeTests(testWithBdd, testWithAppFixtures);
export const { Given, When, Then } = createBdd(test);