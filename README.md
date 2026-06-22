# LifeSync AI

**An Agentic AI relationship manager that predicts customer needs and engages them before they take action.**

Built for the **Digital Engagement** hackathon track. Five chained agents (Behavior → Event Detection → Decision → Personalization → Learning) watch user activity and proactively act — instead of waiting to be asked.

## Stack

| Layer | Tool |
|---|---|
| Frontend | Next.js 14 (App Router) + React + Tailwind CSS |
| Backend / DB / Auth | Supabase |
| Agent orchestration | Custom 5-agent chain in `lib/agents.ts` (swap in `@langchain/langgraph` `StateGraph` for branching logic) |
| LLM | Claude API (`claude-sonnet-4-6`) |
| Notifications | SendGrid (email), Twilio (WhatsApp), Firebase (push) — mocked until keys are added |

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in your keys (see below)
npm run dev
```

Visit `http://localhost:3000` — it redirects to `/dashboard`.

**Demo mode:** if `ANTHROPIC_API_KEY` is unset, the agent pipeline automatically falls back to realistic mock output (see `lib/mockData.ts`), so the dashboard works immediately with zero keys for a hackathon demo. Add a real key to see live Claude reasoning.

## Setting up Supabase (optional for demo, required for production)

1. Create a project at [supabase.com](https://supabase.com)
2. Open the SQL editor and run `supabase/schema.sql`
3. Copy your Project URL + anon key into `.env.local`
4. Enable email auth under Authentication → Providers

## Running the agent pipeline

```
POST /api/agents
{ "userId": "demo-user-1", "activity": { "spend": [...], "events": [...] } }
```

This runs the full chain server-side: `lib/agents.ts` → `runAgentPipeline()`. Each step is logged with a timestamp so it can drive a live timeline UI exactly like the dashboard's "Agent Activity" panel.

## Folder structure

```
lifesync-ai/
├── app/
│   ├── api/agents/route.ts     # agent pipeline endpoint
│   ├── dashboard/page.tsx      # main demo screen
│   ├── layout.tsx
│   └── page.tsx                # redirects → /dashboard
├── components/
│   ├── InsightCard.tsx
│   ├── AgentTimeline.tsx
│   └── RecommendationsPanel.tsx
├── lib/
│   ├── agents.ts                # the 5-agent chain
│   ├── mockData.ts              # demo data
│   └── supabaseClient.ts
├── supabase/schema.sql
└── .env.example
```

## Deploying

Push to GitHub, import into [Vercel](https://vercel.com), add the same env vars from `.env.example` in Project Settings → Environment Variables, deploy. No server config needed — Next.js API routes deploy as serverless functions automatically.

## Where to take this next

- Swap `lib/agents.ts`'s manual chain for a real `@langchain/langgraph` `StateGraph` to add branching (e.g. skip Decision Agent if Behavior Agent flags low engagement)
- Connect Plaid for real transaction data instead of mock activity
- Wire SendGrid/Twilio/Firebase using the empty env vars — sends are currently logged, not actually dispatched
- Add the Learning Agent's feedback loop: write open/click events back to `recommendations.status` and feed history into future Decision Agent prompts
