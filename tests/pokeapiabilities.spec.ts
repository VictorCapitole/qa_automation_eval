import { test, expect } from '@playwright/test';

test('log Pikachu abilities and hidden status', async ({ request }) => {
  const response = await request.get('https://pokeapi.co/api/v2/pokemon/pikachu');
  expect(response.ok()).toBeTruthy();

  const data = await response.json();

  for (const entry of data.abilities) {
    const status = entry.is_hidden ? 'hidden' : 'not hidden';
    console.log(`${entry.ability.name} — ${status} (is_hidden: ${entry.is_hidden})`);
  }
});