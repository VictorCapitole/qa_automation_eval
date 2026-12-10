import { expect, test } from "@playwright/test";
import { PokeApiClient } from "../clients/pokeapi.client";

test("TC14 @BE-NEGATIVE an unknown Pokemon returns HTTP 404", async ({ request }) => {
  const response = await new PokeApiClient(request).getPokemon("not-a-real-pokemon");
  expect(response.status()).toBe(404);
});

test("TC15 @BE-NEGATIVE an unknown ability returns HTTP 404", async ({ request }) => {
  const response = await new PokeApiClient(request).getAbility("not-a-real-ability");
  expect(response.status()).toBe(404);
});