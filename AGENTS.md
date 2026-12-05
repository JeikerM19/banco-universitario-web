# AGENTS.md — Banco Universitario Web

## Stack & Commands
- **Frontend:** React 19, Vite 6 (JavaScript, no TypeScript), Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` tokens in `src/index.css`), React Router DOM v7, `lucide-react`.
- **Commands:** `npm install` · `npm run dev` (`http://localhost:5173`) · `npm run build`.
- **Source of Truth:** `docs/ARCHITECTURE.md`, `docs/CONTRIBUTING.md`, `docs/SPRINT_2_BACKLOG.md`, `docs/design/BrandBoard.md`, `docs/PARCIAL_I_ALCANCE_Y_REQUISITOS.md`.

## Mandatory Project Rules
- **Code in English:** All code identifiers (filenames, components, functions, variables, props, CSS tokens) must be written in English. User-facing UI copy, bank texts, and code comments may be in Spanish.
- **Responsive Institutional Site (`RF-INS-05` & `RNF-06`):** Institutional routes (`/`, `/servicios`, `/nosotros`, `/contacto`) must be 100% static (zero HTTP/API calls) and fully responsive across Mobile (`390px`), Tablet (`768px`), and Desktop (`1440px`) with zero horizontal overflow. Import all official bank texts from `src/data/institutionalData.js`.
- **Modularity & Ownership:** Keep components small (`< 120` lines) by splitting page sections into subcomponents. Only edit files owned by your Jira ticket (`docs/CONTRIBUTING.md`).
- **Security:** Never commit `.env` files, tokens, or credentials.

## Agent Workflow, Skills & MCPs
- **Plan First (Reverse Interview):** Use Plan Mode before coding. Ask clarifying questions when requirements or UI details are ambiguous before writing code. Start a fresh chat or `/compact` when switching features.
- **Commit-by-Commit Execution:** Never run `git commit` or `git push` automatically. First propose a numbered plan of small atomic commits (`40–100` lines each, `tipo(BU-XX): descripción en español en minúsculas` per `docs/CONTRIBUTING.md`), implement **one commit at a time**, pause for user testing, and provide the exact `git add` / `git commit` commands.
- **Figma MCP (Read-Only):** Before writing any UI code (`BU-30`, `BU-37`–`BU-42`), inspect the ticket's `nodeId` in Figma (`fileKey: WyiAKBJf4UGLhLU2lV3iOh`, `pageId: 72:2`). Never modify Figma nodes.
- **Context7 MCP:** Use Context7 when verifying up-to-date React 19, Vite 6, Tailwind v4, or React Router v7 APIs.
- **On-Demand Skills:** Load `.agents/skills/bu-ticket-workflow/SKILL.md` for Jira ticket execution/PRs and `.agents/skills/bu-ui-brandboard/SKILL.md` for BrandBoard/UI rules.
