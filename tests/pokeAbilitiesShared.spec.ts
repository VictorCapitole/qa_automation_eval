import { test, expect } from '@playwright/test';

test('compare how many Pokemon share Pikachu abilities', async ({ request }) => {
  const pikachuRes = await request.get('https://pokeapi.co/api/v2/pokemon/pikachu');
  expect(pikachuRes.ok()).toBeTruthy();
  const pikachuData = await pikachuRes.json();

  const abilityCounts = await Promise.all(
    pikachuData.abilities.map(async (entry: { ability: { name: string; url: string }; is_hidden: boolean }) => {
      const abilityRes = await request.get(entry.ability.url);
      expect(abilityRes.ok()).toBeTruthy();
      const abilityData = await abilityRes.json();

      return {
        name: entry.ability.name,
        isHidden: entry.is_hidden,
        pokemonCount: abilityData.pokemon.length,
      };
    })
  );

  abilityCounts.sort((a, b) => b.pokemonCount - a.pokemonCount);

  const [higher, lower] = abilityCounts;
  console.log(
    `"${higher.name}" is higher (${higher.pokemonCount} Pokémon vs ${lower.pokemonCount} for "${lower.name}")`
  );

  expect(abilityCounts.length).toBe(2);
  expect(higher.pokemonCount).toBeGreaterThan(lower.pokemonCount);
});