# Continuum

**Deploy persistent AI agents that work 24/7.**

Continuum is an AI Agent Cloud platform. Users create agents, choose a plan, and their agents run forever — with persistent memory, real tool access, and usage-based billing. No VPS to buy, no Docker to configure.

Powered by [Hermes-Agent](https://huggingface.co/NousResearch) (NousResearch) via OpenRouter.

---

## What it does

Most AI tools answer a question and stop. Continuum agents keep running:

```
User creates agent
       ↓
Continuum deploys it on your VPS runtime
       ↓
Hermes-Agent runs continuously via OpenRouter
       ↓
Agent accumulates memory, completes tasks, calls tools
       ↓
User pays per plan + ACU usage through Polar.sh
```

Users never interact with OpenRouter directly. It is your infrastructure layer.

---

## Agent types

| Type | Tools |
|---|---|
| Research Agent | Web search, news aggregation, Reddit analysis, report generation |
| Coding Agent | GitHub integration, PR creation, bug triage, test execution |
| VPS Agent | SSH access, log monitoring, service management, intrusion detection |

---

## Pricing model

Plans cover compute runtime. Usage is billed separately through **Agent Compute Units (ACUs)**.

**1 ACU = 1,000 model tokens + 1 tool call + 30 seconds of runtime**

| Plan | Price | Agents | ACU / month |
|---|---|---|---|
| Nano | $5/mo | 3 | 500 |
| Pro | $15/mo | 20 | 3,000 |
| Team | $49/mo | 100 | 15,000 |

Extra ACUs: **$1 per 1,000 ACUs**, billed at end of period via Polar.sh.

---

## Tech stack

- **Framework:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS 4 (Mastercard-inspired design system)
- **Database:** SQLite via libsql + Drizzle ORM
- **Auth:** better-auth
- **Billing:** Polar.sh (subscriptions + usage-based meters)
- **AI runtime:** Hermes-3 (NousResearch) via OpenRouter
- **Deployment:** Docker + nginx on any VPS

---

## Project structure

```
app/
  page.tsx                    # Landing page
  pricing/page.tsx            # Pricing + ACU explainer
  login/page.tsx
  signup/page.tsx
  dashboard/
    page.tsx                  # Overview: stats, agents, activity
    agents/page.tsx           # Agent list
    agents/new/page.tsx       # 3-step deploy wizard
    agents/[id]/page.tsx      # Agent detail: tasks, memory, ACU
    billing/page.tsx          # Plan + invoices via Polar.sh
  api/
    agents/route.ts           # CRUD for agents
    usage/route.ts            # ACU usage for billing period
    webhooks/polar/route.ts   # Polar.sh webhook (plan sync)
    health/route.ts

lib/
  hermes-agent.ts             # Agentic loop: Hermes-3 + tools + ACU tracking
  openrouter.ts               # OpenRouter client (hidden from users)
  polar.ts                    # Polar.sh checkout + usage reporting
  db.ts                       # Drizzle schema: users, agents, memory, tasks, usage

components/
  nav.tsx                     # Floating pill navigation
  footer.tsx                  # Ink black 4-column footer
  ui/button.tsx

Dockerfile                    # Multi-stage, Next.js standalone
docker-compose.yml            # App + nginx, SQLite volume
nginx.conf                    # Reverse proxy + SSL template
```

---

## Local development

### Prerequisites

- Node.js 22+
- An [OpenRouter](https://openrouter.ai) API key
- A [Polar.sh](https://polar.sh) account and organization

### Setup

```bash
git clone https://github.com/3289david/continuum-agent-cloud
cd continuum-agent-cloud
npm install
cp .env.example .env
```

Edit `.env` with your keys:

```env
DATABASE_URL=file:./continuum.db
BETTER_AUTH_SECRET=<openssl rand -base64 32>
BETTER_AUTH_URL=http://localhost:3000

OPENROUTER_API_KEY=sk-or-v1-...

POLAR_ACCESS_TOKEN=polar_...
POLAR_ORGANIZATION_ID=...
POLAR_WEBHOOK_SECRET=...
POLAR_PRODUCT_NANO=...
POLAR_PRODUCT_PRO=...
POLAR_PRODUCT_TEAM=...
POLAR_METER_ID=...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

```bash
npm run db:push   # Initialize SQLite schema
npm run dev       # Start dev server at localhost:3000
```

---

## VPS deployment

### Requirements

- Any VPS (Hetzner, DigitalOcean, Linode, etc.) running Ubuntu 22+
- Docker + Docker Compose installed
- A domain pointed at your server

### Steps

```bash
# 1. Clone the repo on your VPS
git clone https://github.com/3289david/continuum-agent-cloud
cd continuum-agent-cloud

# 2. Copy and fill in environment variables
cp .env.example .env
nano .env

# 3. Update nginx.conf with your domain
sed -i 's/YOUR_DOMAIN/yourdomain.com/g' nginx.conf

# 4. Get SSL certificate (before starting nginx)
docker run --rm -v $(pwd)/certbot_www:/var/www/certbot \
  -v $(pwd)/certbot_conf:/etc/letsencrypt \
  certbot/certbot certonly --webroot \
  -w /var/www/certbot -d yourdomain.com

# 5. Build and start
docker compose up -d --build

# 6. Check health
curl https://yourdomain.com/api/health
```

The SQLite database is stored in a Docker volume (`continuum_data`) so it persists across restarts and redeploys.

### Updating

```bash
git pull
docker compose up -d --build
```

---

## Polar.sh setup

1. Create an organization at [polar.sh](https://polar.sh)
2. Create three products: **Nano** ($5), **Pro** ($15), **Team** ($49) — recurring monthly
3. Create a usage meter named `acu_usage`
4. Add a webhook pointing to `https://yourdomain.com/api/webhooks/polar` with events:
   - `subscription.created`
   - `subscription.updated`
   - `subscription.canceled`
   - `subscription.revoked`
5. Copy product IDs, meter ID, webhook secret into `.env`

---

## Hermes-Agent integration

The agent runtime is in `lib/hermes-agent.ts`. It calls Hermes-3 (405B) on OpenRouter with an agentic loop:

```
System prompt (per agent type)
       ↓
User message: agent goal + current task
       ↓
Hermes-3 responds with tool calls or final output
       ↓
Tool calls are executed (web_search, ssh_exec, github_*, etc.)
       ↓
Results fed back to Hermes-3
       ↓
Loop repeats up to 10 iterations
       ↓
ACU usage tracked and reported to Polar.sh meter
```

Tool implementations in `lib/hermes-agent.ts` are currently stubs. Replace them with:

| Tool | Suggested implementation |
|---|---|
| `web_search` | SerpAPI, Brave Search API, or Tavily |
| `fetch_url` | `node-fetch` + `cheerio` or Playwright |
| `store_memory` | Write to `agent_memory` table in DB |
| `github_*` | GitHub REST API with user OAuth token |
| `ssh_exec` | `ssh2` npm package |
| `read_logs` | SSH + `tail -n` or a log aggregator API |

---

## Design system

The UI follows the design system in `DESIGN.md` — a Mastercard-inspired editorial language:

- **Background:** Canvas Cream `#F3F0EE` (never pure white)
- **Text + CTAs:** Ink Black `#141413`
- **Accent arcs:** Light Signal Orange `#F37338`
- **Font:** Sofia Sans (open-source substitute for MarkForMC)
- **Border radius:** 20px buttons, 40px cards/heroes, 999px pills
- **Nav:** Floating white pill, 24px from top, soft shadow
- **No emojis anywhere — SVGs only**

---

## License

MIT — see [LICENSE](LICENSE).
