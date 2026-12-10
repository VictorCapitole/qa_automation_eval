import { expect, test, type APIRequestContext } from "@playwright/test";

const API_URL = "https://pokeapi.co/api/v2";

type Pokemon = {
  name: string;
  abilities: Array<{
    ability: { name: string; url: string };
    is_hidden: boolean;
    slot: number;
  }>;
  moves: Array<{ move: { name: string } }>;
};

type Ability = {
  name: string;
  pokemon: Array<{ pokemon: { name: string } }>;
};

async function getPokemon(request: APIRequestContext, nameOrId: string | number): Promise<Pokemon> {
  const response = await request.get(`${API_URL}/pokemon/${nameOrId}`);
  expect(response.ok(), `GET pokemon/${nameOrId} should succeed`).toBeTruthy();
  return response.json() as Promise<Pokemon>;
}

test("Pikachu has two abilities with valid expanded data and different Pokémon counts", async ({ request }) => {
  const pikachu = await getPokemon(request, 25);
  expect(pikachu.name).toBe("pikachu");
  expect(pikachu.abilities).toHaveLength(2);

  const abilities = await Promise.all(
    pikachu.abilities.map(async ({ ability, is_hidden, slot }) => {
      expect(ability.name).not.toBe("");
      expect(ability.url).toMatch(/^https:\/\/pokeapi\.co\/api\/v2\/ability\/\d+\/$/);
      expect(typeof is_hidden).toBe("boolean");
      expect(slot).toBeGreaterThan(0);

      const response = await request.get(ability.url);
      expect(response.ok(), `GET ${ability.url} should succeed`).toBeTruthy();
      const expanded = (await response.json()) as Ability;
      expect(expanded.name).toBe(ability.name);

      return { name: ability.name, pokemonCount: expanded.pokemon.length };
    }),
  );

  const [lowerSharedCount, higherSharedCount] = abilities
    .map(({ pokemonCount }) => pokemonCount)
    .sort((left, right) => left - right);
  expect(higherSharedCount).toBeGreaterThan(lowerSharedCount);
});

test("Pikachu has more than 100 moves", async ({ request }) => {
  const pikachu = await getPokemon(request, 25);

  expect(pikachu.moves.length).toBeGreaterThan(100);
});

test("Pikachu shares more than 10 moves with Electabuzz", async ({ request }) => {
  const [pikachu, electabuzz] = await Promise.all([
    getPokemon(request, 25),
    getPokemon(request, "electabuzz"),
  ]);
  const electabuzzMoves = new Set(electabuzz.moves.map(({ move }) => move.name));
  const sharedMoves = pikachu.moves.filter(({ move }) => electabuzzMoves.has(move.name));

  expect(sharedMoves.length).toBeGreaterThan(10);
});
