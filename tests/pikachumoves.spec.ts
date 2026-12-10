import { test, expect } from '@playwright/test';

test('check Pikachu moves count and list in console', async ({ request }) => {
  const response = await request.get('https://pokeapi.co/api/v2/pokemon/pikachu');
  expect(response.ok()).toBeTruthy();

  const data = await response.json();
  const moveNames = data.moves.map((entry: { move: { name: string } }) => entry.move.name);

  console.log(`Total moves in PokéAPI for Pikachu: ${moveNames.length}`);
  console.log(moveNames);

  expect(moveNames.length).toBeGreaterThan(100);
});