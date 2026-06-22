# Contributing to Continuum

Thanks for your interest in contributing.

## Getting started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/continuum-agent-cloud`
3. Install dependencies: `npm install`
4. Copy env: `cp .env.example .env` and fill in your keys
5. Push the DB schema: `npm run db:push`
6. Start the dev server: `npm run dev`

## What to work on

Good first contributions:

- **Tool implementations** — The agent tools in `lib/hermes-agent.ts` are stubs. Real implementations for `web_search`, `fetch_url`, `github_*`, `ssh_exec`, and `read_logs` are the highest-value additions.
- **Auth wiring** — `better-auth` is installed but not fully wired into the API routes. Session middleware + login/signup handlers are needed.
- **Dashboard live data** — The dashboard pages use mock data. Wire them to the real DB via API routes.
- **Agent scheduler** — A cron-based scheduler for agents set to `hourly` or `daily` mode.

## Code style

- TypeScript strict mode — no `any` without a comment
- No emojis in code or UI — SVGs only
- Follow the design system in `DESIGN.md` for any UI changes
- No comments explaining what the code does — only why, when non-obvious

## Pull requests

- Keep PRs focused — one feature or fix per PR
- Include a short description of what changed and why
- The build must pass: `npm run build`

## Design system

All UI work must follow `DESIGN.md`. Key rules:

- Background is always Canvas Cream `#F3F0EE`, never white
- Border radius: 20px buttons, 40px cards, 999px pills — nothing in between
- Signal Orange `#CF4500` is reserved for legal/consent actions only
- No uppercase text except 14px eyebrow labels
