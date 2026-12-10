import { expect, test } from "@playwright/test";
import { PokeApiClient } from "../clients/pokeapi.client";
import { getPokemon } from "./helpers";

test("TC05 @BE-REQ-05 Pikachu has more than 100 moves", async ({ request }) => {
  const pikachu = await getPokemon(new PokeApiClient(request), "pikachu");
  expect(pikachu.moves.length).toBeGreaterThan(100);
});

test("TC06 @BE-REQ-06 Pikachu and Electabuzz share more than 10 moves", async ({ request }) => {
  const client = new PokeApiClient(request);
  const [pikachu, electabuzz] = await Promise.all([
    getPokemon(client, "pikachu"),
    getPokemon(client, "electabuzz"),
  ]);
  const pikachuMoves = new Set(pikachu.moves.map(({ move }) => move.name));
  const electabuzzMoves = new Set(electabuzz.moves.map(({ move }) => move.name));
  const sharedMoves = [...pikachuMoves].filter((move) => electabuzzMoves.has(move));

  expect(sharedMoves.length).toBeGreaterThan(10);
});

test("TC10 @BE-QUALITY Pikachu and Electabuzz move lists contain no duplicates", async ({ request }) => {
  const client = new PokeApiClient(request);
  const [pikachu, electabuzz] = await Promise.all([
    getPokemon(client, "pikachu"),
    getPokemon(client, "electabuzz"),
  ]);

  for (const pokemon of [pikachu, electabuzz]) {
    const names = pokemon.moves.map(({ move }) => move.name);
    expect(new Set(names).size, `${pokemon.name} should not repeat a move`).toBe(names.length);
  }
});