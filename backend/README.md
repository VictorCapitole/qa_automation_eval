# PokeAPI Backend Tests

This folder tests the PokeAPI requirements from the assessment. It uses Playwright's API request fixture, so no browser is launched.

## Required Tests

These six tests map directly to the backend requirements in the assignment README. Each test has a `@BE-REQ-*` tag:

| Requirement tag | Test | Check |
|---|---|---|
| `@BE-REQ-01` | TC01 | Pikachu has exactly two abilities. |
| `@BE-REQ-02` | TC02 | Each ability includes its name, URL, hidden flag, and slot. |
| `@BE-REQ-03` | TC03 | Each ability URL returns expanded data with a matching name. |
| `@BE-REQ-04` | TC04 | One ability is associated with more unique Pokemon than the other. |
| `@BE-REQ-05` | TC05 | Pikachu has more than 100 moves. |
| `@BE-REQ-06` | TC06 | Pikachu and Electabuzz share more than 10 unique moves. |

## Additional Quality Tests

`TC07`–`TC15` check duplicate abilities and moves, unique ability slots, Pikachu's presence in ability data, Pokemon identity and measurements, and 404 responses. They provide extra coverage but are not part of the six required scenario checks.

The tests use live API data; ability and move counts are calculated at run time. AJV validates only the response fields used by these checks and allows additional API fields.

## Run

From this folder:

```bash
npm ci
npm test
npm run typecheck
```

Run only the required assessment checks:

```bash
npm run test:required
```

This command selects the six `@BE-REQ-*` tests only.

This workspace inspects HTTPS traffic with a local certificate that Node does not trust by default. `ignoreHTTPSErrors` is enabled for this test project so requests can run here; use a trusted CA configuration instead in environments where certificate validation is required.