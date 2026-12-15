# AGENTS.md

Rules for coding agents (such as Goose) and for people working in this repo.

## What Elfy is

A learning project. Customers pick a thing (a pizza, a cake, a train set),
buy its raw materials, and elves make it. The real goals are to learn merchant
wallets, fiat vs stablecoin payments, and agent orchestration. See README.md.

## How to work here

- Use **pnpm**, never npm or yarn. The pnpm version is pinned in `package.json`
  (`packageManager`); run `corepack enable` once to get it.
- **One step per pull request.** Keep each change small and about one thing.
- **Every change comes with tests.** Tests sit next to the code as
  `thing.test.ts` beside `thing.ts`, and run with Vitest.
- **Keep code plain and well commented.** The owner knows Python and Java and is
  learning TypeScript. Prefer simple functions and types over clever tricks.
  Comment the why, and explain any TypeScript feature a newcomer might not know.
- Before opening a pull request, all of these must pass:

  ```sh
  pnpm lint        # Biome: lint and format check (pnpm format fixes most issues)
  pnpm typecheck   # strict TypeScript
  pnpm test        # Vitest
  ```

## Hard rules

- **No real keys and no real money.** Never put a key, token or secret in code
  or tests. Read keys from the environment (see `.env.example`). Stripe runs in
  test mode only, and stablecoins only on a testnet.
- **Payments stay deterministic.** Code in `packages/payments` and the cashier
  elf is plain code with fixed rules. No language model ever decides an amount,
  a charge or a balance.
- **Only `packages/llm` touches the AI SDK.** No other package imports `ai` or
  `@openrouter/ai-sdk-provider`; they ask `@elfy/llm` for a model instead.
- **Tests never call a real model or a real payment API.** Use fakes.

## Where things go

| Folder              | What belongs there                                               |
| ------------------- | ---------------------------------------------------------------- |
| `apps/web`          | The shop, and the chat with your head elf                        |
| `apps/server`       | The HTTP API that wires the packages together and runs the elves |
| `packages/shared`   | Types used everywhere: Money (minor units), ids, statuses        |
| `packages/catalog`  | Products, variants, recipes, materials, stepwise instructions    |
| `packages/orders`   | Cart, orders, shipping status                                    |
| `packages/payments` | Card, stablecoin and wallet providers behind one interface       |
| `packages/agents`   | The elves, one folder each, with the prompt inside `agent.ts`    |
| `packages/llm`      | The only wrapper over the AI SDK and OpenRouter                  |

Packages import each other by name (`@elfy/payments`), never by a relative
path into another package's folder.
