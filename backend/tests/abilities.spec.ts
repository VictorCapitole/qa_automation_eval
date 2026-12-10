import { expect, test } from "@playwright/test";
import { PokeApiClient } from "../clients/pokeapi.client";
import { getAbilityAtUrl, getPokemon } from "./helpers";

test("TC01 @BE-REQ-01 Pikachu has exactly two abilities", async ({ request }) => {
  const pikachu = await getPokemon(new PokeApiClient(request), "pikachu");
  expect(pikachu.abilities).toHaveLength(2);
});

test("TC02 @BE-REQ-02 each ability has the required metadata", async ({ request }) => {
  const pikachu = await getPokemon(new PokeApiClient(request), "pikachu");

  for (const entry of pikachu.abilities) {
    expect(entry.ability.name).not.toBe("");
    expect(new URL(entry.ability.url).protocol).toBe("https:");
    expect(typeof entry.is_hidden).toBe("boolean");
    expect(Number.isInteger(entry.slot)).toBe(true);
    expect(entry.slot).toBeGreaterThan(0);
  }
});

test("TC03 @BE-REQ-03 ability URLs return matching expanded resources", async ({ request }) => {
  const client = new PokeApiClient(request);
  const pikachu = await getPokemon(client, "pikachu");

  for (const entry of pikachu.abilities) {
    const expanded = await getAbilityAtUrl(client, entry.ability.url);
    expect(expanded.name).toBe(entry.ability.name);
  }
});

test("TC04 @BE-REQ-04 Pikachu abilities differ in their associated Pokemon counts", async ({ request }) => {
  const client = new PokeApiClient(request);
  const pikachu = await getPokemon(client, "pikachu");
  const expandedAbilities = await Promise.all(
    pikachu.abilities.map(({ ability }) => getAbilityAtUrl(client, ability.url)),
  );
  const associatedCounts = expandedAbilities.map(
    (ability) => new Set(ability.pokemon.map(({ pokemon }) => pokemon.name)).size,
  );

  expect(associatedCounts[0]).not.toBe(associatedCounts[1]);
  expect(Math.max(...associatedCounts)).toBeGreaterThan(Math.min(...associatedCounts));
});

test("TC07 @BE-QUALITY Pikachu ability names are unique", async ({ request }) => {
  const pikachu = await getPokemon(new PokeApiClient(request), "pikachu");
  const names = pikachu.abilities.map(({ ability }) => ability.name);
  expect(new Set(names).size).toBe(names.length);
});

test("TC08 @BE-QUALITY Pikachu ability slots are unique positive integers", async ({ request }) => {
  const pikachu = await getPokemon(new PokeApiClient(request), "pikachu");
  const slots = pikachu.abilities.map(({ slot }) => slot);

  expect(slots.every((slot) => Number.isInteger(slot) && slot > 0)).toBe(true);
  expect(new Set(slots).size).toBe(slots.length);
});

test("TC09 @BE-QUALITY Pikachu appears in each expanded ability resource", async ({ request }) => {
  const client = new PokeApiClient(request);
  const pikachu = await getPokemon(client, "pikachu");
  const expandedAbilities = await Promise.all(
    pikachu.abilities.map(({ ability }) => getAbilityAtUrl(client, ability.url)),
  );

  for (const ability of expandedAbilities) {
    expect(ability.pokemon.some(({ pokemon }) => pokemon.name === "pikachu")).toBe(true);
  }
});