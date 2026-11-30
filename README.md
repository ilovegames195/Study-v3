# Study-v3 — Deep Dive

Independent ocean-themed rare-answer trivia game; not affiliated with Krillion or using its question data or servers. 21 original starter questions, editorial rarity estimates, seven 25-second rounds, Daily and Unlimited practice, and 2–8-player private rooms. No public matchmaking, chat, official statistics or accounts. Use only on permitted devices and networks.

## Deployment

An eligible account owner should review Cloudflare and model terms before deploying. Stay on a free plan unless paid use is approved. In Cloudflare Workers & Pages, import this repository as a Worker named `deep-dive-game`, using the repository root and deploy command `npx wrangler deploy`. Alternatively, on a personal computer run `npm install`, `npx wrangler login`, and `npm run deploy` in the repo root. The configuration includes the AI and SQLite Durable Object bindings and the GitHub Pages origin. Copy the actual HTTPS Worker URL into `docs/config.mjs` (without trailing slash). Never put an API token in the repository.

In GitHub Settings > Pages select Deploy from a branch, `main`, `/docs`. Until the Worker URL is configured, only local answer-bank practice works.

## Privacy and limits

Use non-identifying nicknames and trivia answers only. Unknown answers and questions are sent to Cloudflare Workers AI; names and room codes are not included in model requests. The room stores answers and nicknames temporarily and expires after 24 hours. A daily hashed IP counter throttles room creation. There are daily AI and room creation limits. Origin checking is not authentication. This is a private-game prototype, not hardened for unrestricted public traffic. AI judgments may be inaccurate, and unfamiliar valid answers receive estimated points. The model and quotas may change. No official rarity statistics are available.

Run `npm test` locally for scoring and a mocked multiplayer backend test. Live deployment and AI require separate testing.
