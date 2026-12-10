import { expect, type APIResponse } from "@playwright/test";
import type { ValidateFunction } from "ajv";
import { PokeApiClient } from "../clients/pokeapi.client";
import type { AbilityResponse, PokemonResponse } from "../types/pokeapi.types";
import { validateAbilityResponse, validatePokemonResponse } from "../schemas/pokeapi.schemas";

export async function readValidJson<T>(
  response: APIResponse,
  validator: ValidateFunction<T>,
  resourceDescription: string,
): Promise<T> {
  expect(response.status(), `${resourceDescription} should return HTTP 200`).toBe(200);
  expect(response.headers()["content-type"] ?? "").toContain("application/json");

  const body: unknown = await response.json();
  const valid = validator(body);
  expect(valid, `${resourceDescription} schema errors: ${JSON.stringify(validator.errors)}`).toBe(true);
  return body as T;
}

export async function getPokemon(client: PokeApiClient, name: string): Promise<PokemonResponse> {
  return readValidJson(await client.getPokemon(name), validatePokemonResponse, `Pokemon resource ${name}`);
}

export async function getAbilityAtUrl(client: PokeApiClient, url: string): Promise<AbilityResponse> {
  return readValidJson(await client.getResource(url), validateAbilityResponse, `Ability resource ${url}`);
}