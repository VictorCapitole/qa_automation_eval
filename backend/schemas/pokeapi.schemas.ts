import Ajv, { type AnySchema } from "ajv";
import addFormats from "ajv-formats";
import type { AbilityResponse, PokemonResponse } from "../types/pokeapi.types";

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const namedApiResource: AnySchema = {
  type: "object",
  required: ["name", "url"],
  properties: {
    name: { type: "string", minLength: 1 },
    url: { type: "string", format: "uri" },
  },
  additionalProperties: true,
};

export const pokemonResponseSchema: AnySchema = {
  type: "object",
  required: ["id", "name", "height", "weight", "abilities", "moves"],
  properties: {
    id: { type: "integer", minimum: 1 },
    name: { type: "string", minLength: 1 },
    height: { type: "integer", minimum: 1 },
    weight: { type: "integer", minimum: 1 },
    abilities: {
      type: "array",
      items: {
        type: "object",
        required: ["is_hidden", "slot", "ability"],
        properties: {
          is_hidden: { type: "boolean" },
          slot: { type: "integer", minimum: 1 },
          ability: namedApiResource,
        },
        additionalProperties: true,
      },
    },
    moves: {
      type: "array",
      items: {
        type: "object",
        required: ["move"],
        properties: { move: namedApiResource },
        additionalProperties: true,
      },
    },
  },
  additionalProperties: true,
};

export const abilityResponseSchema: AnySchema = {
  type: "object",
  required: ["id", "name", "pokemon"],
  properties: {
    id: { type: "integer", minimum: 1 },
    name: { type: "string", minLength: 1 },
    pokemon: {
      type: "array",
      items: {
        type: "object",
        required: ["is_hidden", "slot", "pokemon"],
        properties: {
          is_hidden: { type: "boolean" },
          slot: { type: "integer", minimum: 1 },
          pokemon: namedApiResource,
        },
        additionalProperties: true,
      },
    },
  },
  additionalProperties: true,
};

export const validatePokemonResponse = ajv.compile<PokemonResponse>(pokemonResponseSchema);
export const validateAbilityResponse = ajv.compile<AbilityResponse>(abilityResponseSchema);