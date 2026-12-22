# Merrily

> Built with Arc Studio - money-powered apps in minutes

This is the **project memory** - what Arc Studio remembers about building this app. It helps future agents (or humans) understand and extend the project.

---

## What This App Does

Gửi thiệp Giáng sinh và Năm mới cho bạn bè kèm quà USDC. Người nhận nhận quà bằng một lần xác nhận, ai cũng có thể boa USDC cho người gửi. UI tiếng Việt, Arc Light + glass.

## Deployed contracts

- GreetingCards (Arc Testnet, chain 5042002): `0xa113f2d0b516d57ef34abc5e13eafe314a2c9762`, tx `0x7e60151a17450a5cbdbf3b35685bcf7f92cdd60ff7cbc0eeebbab3c22dff4dee` (v2: 12 themes, MAX_THEME=11; v1 at 0x5aeb...e880 is retired). Constructor arg: USDC `0x3600000000000000000000000000000000000000`. Address is read from `VITE_GREETING_CARDS_ADDRESS` in `.env`. ABI in `src/lib/greetingCardsAbi.ts`.
- Gifts expire for refund after 30 days (recipient can still claim until the sender refunds). Tips go straight from tipper to sender, never custodied.
- Share links use `/?card=<id>` via `buildShareLink` (no secrets).

## Tech Stack

- Frontend: React 18, Vite, TypeScript, Tailwind CSS
- Web3: wagmi v2, viem v2, ConnectKit
- Contracts: Solidity 0.8.28 + Foundry. Sources in `contracts/`, unit tests in `contracts/test/*.t.sol`. Build with `bun run contracts:build` (`forge build`), test with `bun run contracts:test` (`forge test`).
- Wallet: injected (MetaMask, etc.)
- Chain: Arc Testnet (Chain ID: 5042002, imported from `viem/chains`)
- Token: USDC (6 decimals) (Address: 0x3600000000000000000000000000000000000000, Chain: Arc Testnet)
- Toasts: Sonner

## Key Files

- `src/App.tsx` - Main application logic
- `src/components/` - UI components
- `src/config.ts` - wagmi config (chains, connectors, transports)

## Share links

- Starter apps already ship `getShareBase`, `buildShareLink` and `installShareSync` in `src/lib/share.ts`; import them instead of rewriting them.
- Keep shareable state in the URL path or query, not in the `#fragment`.
- Never put a secret (private key, claim secret, seed phrase, session token, API key) in the URL path or query, encoded or not: every in-app path and query is mirrored to the visitor's studio.arc.io address bar and browser history and reaches servers. A bearer claim secret goes only in the `#fragment` appended to the share link (`` `${await buildShareLink('/claim')}#${secret}` ``) and is read from `location.hash` on load. A link to the app's own share URL shown inside the app must be copy-only or open in a new tab with `target="_blank" rel="noopener noreferrer"`.
- Build every link a user copies or sends with `buildShareLink()` from `src/lib/share.ts`.
- Keep the `installShareSync()` call in `src/main.tsx` when editing it; it keeps the Studio address bar in step with in-app navigation.
- Navigate inside the app with relative links.

## To Run

```bash
bun install
bun run dev
```
