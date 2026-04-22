# Ag-Iters-V4

> A production-ready **Next.js 14 + TypeScript** application scaffolded with
> **Clean Architecture** — built to remain maintainable as the codebase scales.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Quick Start](#quick-start)
4. [Project Structure](#project-structure)
5. [Clean Architecture Layers](#clean-architecture-layers)
6. [API Reference](#api-reference)
7. [Testing](#testing)
8. [Linting & Formatting](#linting--formatting)
9. [Environment Variables](#environment-variables)
10. [Extending the Project](#extending-the-project)

---

## Overview

**Ag-Iters-V4** provides a solid, opinionated foundation for building
full-stack TypeScript applications with Next.js.  It couples the conventions
of the Next.js App Router with the discipline of Clean Architecture so that
business logic, infrastructure concerns, and UI are always kept apart.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org) (App Router) |
| Language | [TypeScript 5](https://www.typescriptlang.org) (strict mode) |
| Testing | [Jest](https://jestjs.io) + [ts-jest](https://kulshekhar.github.io/ts-jest/) |
| Linting | [ESLint](https://eslint.org) + `@typescript-eslint` + `eslint-plugin-import` |
| Formatting | [Prettier](https://prettier.io) |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.local.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build        # Production build
npm run start        # Start production server (after build)
npm run type-check   # TypeScript type checking (no emit)
npm run lint         # ESLint check
npm run lint:fix     # ESLint auto-fix
npm run format       # Prettier format all files
npm run format:check # Prettier check (CI)
npm test             # Run Jest test suite
npm run test:watch   # Jest in watch mode
npm run test:coverage # Jest with coverage report
```

---

## Project Structure

```
ag-iters-v4/
├── src/
│   ├── app/                     # Next.js App Router (pages + API routes)
│   │   ├── api/
│   │   │   ├── health/route.ts  # GET /api/health — liveness probe
│   │   │   └── items/
│   │   │       ├── route.ts          # GET /api/items  POST /api/items
│   │   │       └── [id]/route.ts     # GET PATCH PUT DELETE /api/items/:id
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── domain/                  # ① Business rules — no outside dependencies
│   │   ├── entities/
│   │   ├── value-objects/
│   │   ├── repositories/        # Interfaces only
│   │   ├── services/
│   │   └── errors/
│   │
│   ├── application/             # ② Use cases + DTOs — knows WHAT, not HOW
│   │   ├── dtos/
│   │   ├── errors/
│   │   ├── mappers/
│   │   └── use-cases/
│   │
│   ├── infrastructure/          # ③ I/O implementations
│   │   ├── repositories/        # Implements domain interfaces
│   │   └── container.ts         # Dependency injection composition root
│   │
│   └── interfaces/              # ④ HTTP helpers used by app/api/ route handlers
│       └── http/helpers/
│
├── CLAUDE.md                    # Global architecture contract
├── architecture.json            # Machine-readable layer rules
├── jest.config.ts
├── next.config.ts
├── package.json
├── tsconfig.json
├── .eslintrc.json
└── .prettierrc
```

---

## Clean Architecture Layers

Clean Architecture organises code into concentric layers, with a strict
**dependency rule**: source code dependencies only ever point **inward**.

```
┌────────────────────────────────────────────┐
│              interfaces/                   │  ← HTTP controllers, CLI, agents
│  ┌──────────────────────────────────────┐  │
│  │          application/                │  │  ← Use cases, DTOs, mappers
│  │  ┌────────────────────────────────┐  │  │
│  │  │          domain/               │  │  │  ← Entities, value objects, rules
│  │  └────────────────────────────────┘  │  │
│  └──────────────────────────────────────┘  │
│  infrastructure/ (implements domain ports) │  ← DB, HTTP clients, LLMs
└────────────────────────────────────────────┘
```

### ① `src/domain/`

The **heart** of the application.

- **Entities** — objects with identity and lifecycle (e.g. `Item`).
- **Value Objects** — immutable, compared by value (e.g. `ItemName`, `ItemStatus`).
- **Repository Interfaces** — define *what* persistence operations exist; never *how*.
- **Domain Services** — logic that spans multiple entities.
- **Errors** — `DomainError` signals invariant violations.

> ⛔ Zero imports from `application/`, `infrastructure/`, or `interfaces/`.

---

### ② `src/application/`

**Orchestrates** domain objects to fulfil use cases.

- **Use Cases** — one class, one `execute(dto)` method, one responsibility.
- **DTOs** — plain-object contracts between layers (no domain entities cross this boundary).
- **Mappers** — convert domain entities → DTOs.
- **Application Errors** — `NotFoundError`, `ConflictError`, `ValidationError`.

> ⛔ No ORM, HTTP client, or infrastructure imports.

---

### ③ `src/infrastructure/`

**Implements** the interfaces defined in `domain/`.

- **Repositories** — concrete persistence (currently `InMemoryItemRepository`).
- **`container.ts`** — DI composition root; the only place where concrete classes are instantiated.

> 🔄 Swap `InMemoryItemRepository` for a Postgres/Prisma implementation by
> implementing `IItemRepository` and updating `container.ts` — no other files change.

---

### ④ `src/interfaces/`

**Entry points** into the application.

- **HTTP helpers** — `apiResponse.ts` and `parseJson.ts` used by `src/app/api/` route handlers.
- Controllers are thin: *validate input → call use case → serialise output*.

> ⛔ No business logic. No direct repository calls. No domain imports.

---

## API Reference

All responses follow the envelope shape:
```json
{ "success": true,  "data": { ... } }
{ "success": false, "error": "Human-readable message" }
```

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Liveness probe |
| `GET` | `/api/items` | List all items |
| `POST` | `/api/items` | Create an item `{ id, name, description? }` |
| `GET` | `/api/items/:id` | Get item by ID |
| `PATCH` | `/api/items/:id` | Update name / description |
| `PUT` | `/api/items/:id` | Advance status (PENDING→IN_PROGRESS→DONE) |
| `DELETE` | `/api/items/:id` | Delete an item |

---

## Testing

```bash
npm test                 # All tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report → ./coverage/
```

Tests are co-located with source files and follow the `*.test.ts` convention.

| Test file | What it covers |
|---|---|
| `domain/value-objects/ItemName.test.ts` | Value object invariants |
| `domain/value-objects/ItemStatus.test.ts` | Status factory & guard methods |
| `domain/entities/Item.test.ts` | Entity state transitions |
| `application/use-cases/CreateItemUseCase.test.ts` | Creation & conflict detection |
| `application/use-cases/AdvanceItemStatusUseCase.test.ts` | Status advancement flow |

---

## Linting & Formatting

```bash
npm run lint         # Report ESLint violations
npm run lint:fix     # Auto-fix where possible
npm run format       # Reformat all files with Prettier
npm run format:check # Formatting check for CI pipelines
```

The ESLint config enforces the architecture dependency rules via
`eslint-plugin-import/no-restricted-paths`, preventing imports that violate
the layer boundaries at *lint time*.

---

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Public URL of the application |

Add infrastructure-specific variables (database URLs, API keys, etc.) only in
the `infrastructure/` layer via `process.env`.

---

## Extending the Project

### Add a new domain concept

1. Create an entity in `src/domain/entities/`
2. Add a repository interface in `src/domain/repositories/`
3. Implement the repository in `src/infrastructure/repositories/`
4. Wire it in `src/infrastructure/container.ts`
5. Add use cases in `src/application/use-cases/`
6. Add route handlers in `src/app/api/`

### Swap the database

1. Implement `IItemRepository` in `src/infrastructure/repositories/YourDbItemRepository.ts`
2. Update the single import in `src/infrastructure/container.ts`

No other files need to change.
