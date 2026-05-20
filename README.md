# WonderWorld AI

Full-stack theme park experience built as a **Building AI Apps** capstone. Guests browse WonderWorld products and reviews, chat with a scoped park assistant, and generate AI review summaries on demand using **OpenAI**, **Hugging Face**, and **Ollama**.

**Repository:** [github.com/jiokeokwuosa/wonderworld-ai](https://github.com/jiokeokwuosa/wonderworld-ai)

## Features

- **Home hub** — Choose between the product catalog and the park assistant
- **Park assistant** — In-character chatbot grounded in WonderWorld park info (tickets, rides, hours, policies)
- **Product catalog** — Card grid of tickets, passes, hotel stays, and souvenirs
- **Product details** — Full review list with star ratings
- **Review summaries** — Cached AI summaries in PostgreSQL; users click **Summarize reviews** when no cache exists (fast page loads, no LLM call on first visit)
- **Chat UX** — Markdown messages (GFM), conversation persistence per tab, optional UI sounds
- **Layered API** — Controllers, services, and repositories with Zod validation

## Tech stack

| Layer              | Technologies                                                        |
| ------------------ | ------------------------------------------------------------------- |
| Framework          | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript |
| UI                 | Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com), Lucide icons    |
| Data fetching      | [TanStack Query](https://tanstack.com/query)                        |
| Database           | PostgreSQL, [Prisma 7](https://www.prisma.io), Docker Compose       |
| LLMs               | OpenAI Responses API, Hugging Face Inference, Ollama (local)        |
| Forms / validation | React Hook Form, Zod                                                |
| Testing            | Vitest, React Testing Library, jsdom                                |
| Tooling            | ESLint, Prettier, Husky, lint-staged                                |

## Architecture

```
app/                    # Routes & API handlers (thin re-exports)
server/
  controllers/          # HTTP + error handling
  services/             # Business logic
  repositories/         # Prisma data access
  llm/                  # LLM client, config, prompts
  validation/           # Request / route param schemas
lib/                    # Shared app modules (API client, chat, products, prisma)
utils/                  # Pure helpers (formatting, dates, server URL)
validation/             # Shared Zod parse utilities
types/                  # DTOs and shared TypeScript types
components/             # React UI
hooks/                  # Client hooks (chat, TanStack Query)
prisma/                 # Schema, migrations, seed
```

LLM calls are centralized in `server/llm/client.ts` so providers can be swapped without rewriting services.

## API endpoints

| Method         | Path                                        | Description                                        |
| -------------- | ------------------------------------------- | -------------------------------------------------- |
| `GET`          | `/api/health`                               | Health check (includes DB ping)                    |
| `GET`          | `/api/products`                             | List all products                                  |
| `GET`          | `/api/products/[productId]/reviews`         | Reviews + cached summary (`summary: null` if none) |
| `POST`         | `/api/products/[productId]/reviews/summary` | Generate and cache review summary                  |
| `POST`         | `/api/chat`                                 | Chat message (`conversationId`, `prompt`)          |
| `GET` / `POST` | `/api/users`                                | Sample user endpoints                              |

## Prerequisites

- Node.js 20+
- Docker (for local PostgreSQL)
- [OpenAI API key](https://platform.openai.com/api-keys) (chat)
- Optional: [Hugging Face token](https://huggingface.co/settings/tokens) and [Ollama](https://ollama.com) (review summarization — see `server/llm/client.ts`)

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env
```

| Variable              | Required             | Description                                                         |
| --------------------- | -------------------- | ------------------------------------------------------------------- |
| `DATABASE_URL`        | Yes                  | PostgreSQL connection string                                        |
| `OPENAI_API_KEY`      | Yes (chat)           | OpenAI API key                                                      |
| `HF_TOKEN`            | For HF summarization | Hugging Face access token                                           |
| `LLM_MODEL`           | No                   | OpenAI model override (default: `gpt-4o-mini`)                      |
| `NEXT_PUBLIC_APP_URL` | No                   | Base URL for server-side fetches (default: `http://localhost:3000`) |

### 3. Start PostgreSQL

```bash
npm run docker:up
```

Postgres listens on host port **15432** (see `docker-compose.yml`).

### 4. Database setup

```bash
npm run db:migrate
npm run db:seed
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command               | Description                                         |
| --------------------- | --------------------------------------------------- |
| `npm run dev`         | Generate Prisma client and start Next.js dev server |
| `npm run build`       | Production build                                    |
| `npm run start`       | Start production server                             |
| `npm run test`        | Run unit tests (Vitest)                             |
| `npm run test:watch`  | Vitest watch mode                                   |
| `npm run lint`        | ESLint                                              |
| `npm run format`      | Prettier write                                      |
| `npm run db:migrate`  | Apply Prisma migrations                             |
| `npm run db:seed`     | Seed WonderWorld sample data                        |
| `npm run db:studio`   | Prisma Studio                                       |
| `npm run docker:up`   | Start Postgres container                            |
| `npm run docker:down` | Stop Postgres container                             |

## Testing

Unit tests cover backend services (mocked repositories and LLM), validation, API helpers, utilities, and key React components.

```bash
npm test
```

## Project highlights

- **Prompt files** — `server/llm/prompts/` (`chatbot.txt`, `WonderWorld.md`, `review-summary.txt`) loaded via `generate-prompt.ts`
- **Conversation chaining** — OpenAI Responses API with `previous_response_id` stored per `conversationId`
- **Summary cache** — `ReviewSummary` table with TTL; list endpoint returns cache only, POST generates fresh summary
- **Frontend data layer** — `lib/api/` fetch helpers + TanStack Query hooks in `hooks/queries/`

## License

Private capstone project. All rights reserved unless otherwise noted.
