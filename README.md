# RPG Toolkit — Frontend

An AI-powered toolkit for tabletop RPG campaign management. Generate and manage narrative elements — NPCs, locations, items, and plot hooks — with AI assistance and visualize them in a scrollable timeline.

## Features

- **AI Narrative Generation** — Describe what you want and generate fully-detailed narrative items (NPCs, Locations, Items, Plot Hooks) via AI
- **Timeline View** — Browse all generated narrative items in a chronological, scrollable feed
- **AI Image Generation** — Generate illustrative images for any narrative item on demand
- **Narrative Suggestions** — Each item includes AI-generated follow-up suggestions to expand the story
- **Typed Schema Validation** — All API data is validated with [Zod](https://zod.dev) schemas

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5 |
| Build Tool | Vite (rolldown-vite) |
| Styling | Tailwind CSS 4 |
| Routing | TanStack Router v1 |
| Data Fetching | TanStack Query v5 |
| Validation | Zod v4 |
| Icons | React Icons v5 |
| Package Manager | pnpm |

## Project Structure

```
src/
├── assets/styles/       # Global CSS
├── components/          # Shared UI components (Button, Card, Input, Select, Tag, Header)
├── features/
│   ├── NarrativeItem/   # Narrative item display, API hooks, types, image generation
│   ├── NewNarrative/    # Form to generate new narrative items via AI
│   └── Timeline/        # Scrollable list of narrative items
├── lib/
│   └── api.ts           # Base API client
└── routes/              # TanStack Router file-based routes
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm

### Install dependencies

```bash
pnpm install
```

### Run the development server

```bash
pnpm dev
```

### Build for production

```bash
pnpm build
```

### Preview the production build

```bash
pnpm preview
```
