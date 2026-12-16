# Elfy

Elfy is a marketplace where elves make Christmas gifts. A customer picks a
thing (a pizza, a cake, a train set), buys its raw materials, and talks to a
head elf, who fetches specialist elves to make it. Santa delivers.

It is a learning project, built to explore three things:

- **Merchant wallets**: one top-up balance per customer, over a single ledger.
- **Fiat vs stablecoin payments**: card (Stripe test mode), testnet
  stablecoin, and the wallet balance, all behind one payment interface.
- **Agent orchestration**: a head elf (an LLM) per customer who hands work to
  specialist elves (a rules-based cashier, a buyer, a maker).

The agreed brief is here: https://claude.ai/artifact/MFdRnvDPch9RboaGuRzL5o

> Status: scaffold only. Every package is a stub; no real logic yet.

## Layout

```
apps/
  web/        the shop and the chat with your head elf
  server/     HTTP API that wires the packages together
packages/
  shared/     types used everywhere (Money, ids, statuses)
  catalog/    products, variants, recipes, materials, steps
  orders/     cart, orders, shipping status
  payments/   card, stablecoin and wallet providers behind one interface
  agents/     the elves: head-elf, cashier, buyer, maker
  llm/        the only wrapper over the Vercel AI SDK and OpenRouter
```

Tooling: pnpm workspaces, Turborepo, strict TypeScript, Vitest and Biome, with
GitHub Actions running lint, type check and tests on every pull request.

## Run it

You need Node 24 or newer (see `.nvmrc`).

```sh
corepack enable          # installs the pnpm version pinned in package.json
pnpm install
cp .env.example .env     # then fill in your test keys

pnpm lint                # lint and format check (pnpm format fixes most issues)
pnpm typecheck           # type check every package
pnpm test                # run every package's tests
```

There is nothing to start yet: the web and server apps are stubs until their
frameworks are chosen.

## Working on Elfy

Read [AGENTS.md](AGENTS.md) first. It holds the rules for people and coding
agents alike.
