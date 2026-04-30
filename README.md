# Web App Starter

Opinionated scaffold for a React SPA + FastAPI backend, with the dev tooling already wired up.

## Stack

**Frontend** (`frontend/`)

- Vite + React + TypeScript
- Tailwind CSS v4 + shadcn/ui (Radix primitives, Nova style)
- TanStack Query
- ESLint + Prettier
- Vitest + Testing Library + jsdom

**Backend** (`backend/`)

- Python 3.14 with `uv`
- FastAPI + pydantic v2
- ruff (lint + format)
- pyright (strict mode)
- pytest + pytest-asyncio

**Repo-wide**

- `.editorconfig` for cross-tool consistency
- `.vscode/` workspace settings + recommended extensions
- `lefthook` pre-commit and pre-push hooks

## Getting started

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend (in another terminal)
cd backend
uv sync
uv run fastapi dev main.py
```

The Vite dev server proxies /api/\* to FastAPI on port 8000. Open http://localhost:5173.

After cloning from this template

- Update backend/pyproject.toml name field to your project name
- Update frontend/package.json name field to your project name
- Update this README
- Run `lefthook install` to wire up git hooks locally

# License

MIT
