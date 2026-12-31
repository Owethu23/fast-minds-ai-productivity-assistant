# Fast Minds AI Productivity

Fast Minds is a web workspace with five AI tools for professional work: an email drafter, a meeting notes summarizer, a task planner, a research assistant, and a chat assistant. Each tool collects structured input, sends it to one model through Lovable's AI gateway, and returns plain text you can edit and copy.

I built it as a portfolio project: a consistent design system across five screens, real server-side model calls instead of a key in the browser, and prompts written to keep the model from inventing facts.

## The five tools

| Tool | Route | What it does |
| --- | --- | --- |
| Smart Email Generator | `/email` | Drafts a professional email in the tone and length you pick. |
| Meeting Notes Summarizer | `/notes` | Turns raw notes into decisions, action items, owners and deadlines. |
| AI Task Planner | `/planner` | Builds a prioritised, time-blocked daily or weekly schedule. |
| AI Research Assistant | `/research` | Condenses a topic or a pasted article into findings and next steps. |
| AI Chat Assistant | `/chat` | A multi-turn workplace assistant for the small asks. |

**Smart Email Generator** takes a recipient (optional), a purpose, key points, a tone (formal, friendly, persuasive) and a length (concise, standard, detailed). It returns a subject line starting with `Subject:` followed by the body. The prompt tells the model to use `[bracketed placeholders]` rather than inventing names, dates or commitments. The button stays disabled until you type a purpose.

**Meeting Notes Summarizer** takes an optional meeting title and the raw notes or transcript. It returns five fixed sections: SUMMARY (3 to 5 bullets), DECISIONS, ACTION ITEMS as `[Owner] action, due date`, DEADLINES, and OPEN QUESTIONS. A section with nothing in it comes back as "None identified". It needs at least 20 characters of notes.

**AI Task Planner** takes a horizon (daily or weekly), working hours (defaults to 09:00 to 17:00), fixed commitments, and a task list. It returns PRIORITY ORDER with a one-line reason per task, a time-blocked SCHEDULE, DEFERRED work with a suggested slot, and a one-sentence FOCUS NOTE.

**AI Research Assistant** takes a topic or question, a depth (quick scan, briefing, deep dive), an optional audience, and optional source text. It returns OVERVIEW, KEY FINDINGS, INSIGHTS, RISKS & UNKNOWNS, and RECOMMENDATIONS. It has no web access: when you paste source text it grounds the answer in that text, and when you do not, it answers from the model's own knowledge and is told to flag where that knowledge may be incomplete or out of date.

**AI Chat Assistant** keeps a conversation in the tab, sends the full message history back on every turn, and offers four starter prompts plus a Clear button. The session ends when you reload.

Every page carries the same responsible-AI disclaimer, and every generated output lands in an editable text area with a copy button.

## Screenshots

No screenshots are committed yet. Add images to `docs/` and replace the block below.

```md
![Overview](docs/overview.png)
![Email generator](docs/email.png)
```

## Stack

- TanStack Start 1.168 with React 19 and file-based routing (`src/routes`)
- Vite 8, TypeScript, Tailwind CSS v4
- shadcn/ui components on Radix primitives, lucide icons
- TanStack Query in the root route
- zod for server function input validation
- Vercel AI SDK (`ai` and `@ai-sdk/openai-compatible`) calling Lovable's OpenAI-compatible gateway at `https://ai.gateway.lovable.dev/v1`, model `google/gemini-3.6-flash`
- ESLint and Prettier

The whole app has one server function, `runAi` in `src/lib/ai.functions.ts`. Everything else is client-side React.

## Prerequisites

- **Bun.** The repo ships `bun.lock` and `bunfig.toml`, and the scripts in `package.json` are run through it. Install it with:

  ```sh
  curl -fsSL https://bun.sh/install | bash
  ```

- **A Lovable API key.** See [Environment variables](#environment-variables).

## Setup and run

```sh
git clone https://github.com/Owethu23/fast-minds-ai-productivity-assistant.git
cd fast-minds-ai-productivity-assistant
bun install
cp .env.example .env
# open .env and replace the placeholder with your key
bun run dev
```

Vite prints the local URL when it starts (it came up on `http://localhost:8081` in my Lovable sandbox; other setups usually get `5173`). Open that URL.

Without the key the pages still load, but every generate button fails with "AI is not configured yet."

Other scripts:

| Command | What it does |
| --- | --- |
| `bun run dev` | Vite dev server with hot reload |
| `bun run build` | Production build |
| `bun run build:dev` | Production build in development mode |
| `bun run preview` | Serve the production build locally |
| `bun run lint` | ESLint |
| `bun run format` | Prettier, writes in place |

Deployment is covered in [DEPLOY.md](DEPLOY.md).

## Environment variables

| Name | Required | Read in | Notes |
| --- | --- | --- | --- |
| `LOVABLE_API_KEY` | yes | `src/lib/ai.functions.ts`, inside the server function | Lovable generates one per project and stores it under the project's Secrets. Copy the value into `.env` for local work, and into your host's environment if you deploy somewhere other than Lovable. |

It is not prefixed with `VITE_`, so Vite never inlines it into the browser bundle and it stays on the server. `.env.example` holds the placeholder; commit that file and never the real `.env`.

Where to get the key: open [the Lovable project](https://lovable.dev/projects/54c36ceb-3681-4ec7-8aeb-f8dc8027359a), go to Secrets, and copy the `LOVABLE_API_KEY` value (Lovable's docs: <https://docs.lovable.dev/features/secrets>).

## What this does and does not do

What it does:

- Runs five tools whose model calls happen on the server, with the key kept server-side.
- Validates the server function input with zod, and protects server functions with TanStack Start's CSRF middleware (`src/start.ts`).
- Renders a styled error page instead of a stack trace when a request or render fails (`src/server.ts`, `src/lib/error-page.ts`).

What it does not do:

- **No persistence.** There is no database, no file storage and no server session. Each tool holds its state in React `useState` inside the tab, so a reload clears it and nothing is shared between tools, tabs or devices.
- **No auth.** There are no accounts, no sign-in and no per-user separation. Anyone who can reach a deployed copy can use it and spend the credits behind the key.
- **No tests.** There is no test runner, no test file and no CI in the repo. `lint` and `format` are the only checks.
- **No streaming.** The SDK call streams, but the server function waits for the full text and returns it in one go, so the UI shows a spinner and then the whole answer.
- **No browsing.** The research tool cannot fetch sources; it works from the text you paste.
- **No export.** Output leaves through the clipboard only. Nothing is emailed, filed or saved.

## Built with Lovable

This project was built with [Lovable](https://lovable.dev), and it stays linked to the editor at [lovable.dev/projects/54c36ceb-3681-4ec7-8aeb-f8dc8027359a](https://lovable.dev/projects/54c36ceb-3681-4ec7-8aeb-f8dc8027359a). Commits pushed to the connected branch sync back into the editor, so keep the branch in a working state and avoid force-pushing or rebasing commits that are already pushed.

Built by Owethu Mthembu.
