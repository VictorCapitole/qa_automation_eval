import { expect, test } from "@playwright/test";
import { PokeApiClient } from "../clients/pokeapi.client";
import { getPokemon } from "./helpers";

test("TC11 @BE-QUALITY Pokemon endpoint returns the requested Pokemon", async ({ request }) => {
  const client = new PokeApiClient(request);

  for (const name of ["pikachu", "electabuzz"]) {
    const pokemon = await getPokemon(client, name);
    expect(pokemon.name).toBe(name);
  }
});

test("TC12 @BE-QUALITY Pokemon height and weight are positive integers", async ({ request }) => {
  const pokemon = await getPokemon(new PokeApiClient(request), "pikachu");

  expect(Number.isInteger(pokemon.height)).toBe(true);
  expect(pokemon.height).toBeGreaterThan(0);
  expect(Number.isInteger(pokemon.weight)).toBe(true);
  expect(pokemon.weight).toBeGreaterThan(0);
});

test("TC13 @BE-QUALITY Pokemon id is a positive integer", async ({ request }) => {
  const pokemon = await getPokemon(new PokeApiClient(request), "pikachu");

  expect(Number.isInteger(pokemon.id)).toBe(true);
  expect(pokemon.id).toBeGreaterThan(0);
});