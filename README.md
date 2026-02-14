# Second Brain Review OS

A Next.js (App Router) dashboard that centralizes memories, documents, and task lanes so weekly reviews take minutes instead of hours. Built with TypeScript, Tailwind CSS, and lightweight mock data that you can swap with real storage (Notion, Drive, markdown files, etc.).

## Features

- **Unified filters** – search across memories, documents, and tasks simultaneously, and scope the view by tag or rolling timeframes (7 / 30 days / all).
- **Memory stream** – timeline cards display highlights, actions, emotional tone, and backlinks to supporting documents.
- **Document library** – sortable table with PARA-ready metadata (category, status, owner, tags, last updated).
- **Execution lane** – kanban-style view (Now / Next / Later) with priority, ownership, and doc backlinks.
- **Weekly ritual card** – pre-loaded checklist to guide reviews plus quick stats (next review slot, reflection summary, focus areas).

Everything is data-driven from `src/data/sampleData.ts`, so you only touch one file to seed the UI.

## Getting started

```bash
npm install
npm run dev
```

Then visit [http://localhost:3000](http://localhost:3000) to use the dashboard.

## Customize it

1. **Update data** – replace the sample objects in `src/data/sampleData.ts` with real memories, docs, and tasks. Wire it to APIs or local files later by swapping the data import for a server action.
2. **Add storage** – drop a persistence layer (Supabase, Notion API, Xata, etc.) and hydrate the dashboard via `async` server components.
3. **Automations** – connect capture/ingest flows (email parser, Google Drive sync, audio transcriber) and push clean metadata into the same shape the UI expects.

## Scripts

- `npm run dev` – Next.js dev server with fast refresh.
- `npm run build` – production build.
- `npm run lint` – ESLint (Next.js + Tailwind config).

## Next steps

- Hook in authentication (NextAuth, Clerk, or your own middleware).
- Replace mock data with a real data layer (filesystem, vector store, Notion, etc.).
- Add write flows: capture new memories, upload docs, promote/demote tasks.
- Layer AI helpers (summaries, suggested rituals, spaced repetition prompts).

Have fun turning your notes, documents, and actions into a real second brain. 🧠
