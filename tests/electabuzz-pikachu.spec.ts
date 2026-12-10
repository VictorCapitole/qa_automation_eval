import { test, expect } from '@playwright/test';

test('Pikachu shares more than 10 moves with Electabuzz', async ({ request }) => {
  const [pikachuRes, electabuzzRes] = await Promise.all([
    request.get('https://pokeapi.co/api/v2/pokemon/pikachu'),
    request.get('https://pokeapi.co/api/v2/pokemon/electabuzz'),
  ]);

  expect(pikachuRes.ok()).toBeTruthy();
  expect(electabuzzRes.ok()).toBeTruthy();

  const [pikachuData, electabuzzData] = await Promise.all([
    pikachuRes.json(),
    electabuzzRes.json(),
  ]);

  const pikachuMoves = new Set<string>(
    pikachuData.moves.map((entry: { move: { name: string } }) => entry.move.name)
  );

  const sharedMoves = electabuzzData.moves
    .map((entry: { move: { name: string } }) => entry.move.name)
    .filter((moveName: string) => pikachuMoves.has(moveName));

  console.log(`Shared moves count: ${sharedMoves.length}`);
  console.log('Shared moves:', sharedMoves);

  expect(sharedMoves.length).toBeGreaterThan(10);
});