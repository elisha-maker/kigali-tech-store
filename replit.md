# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **kigali-tech-store** (`/`) — Vue 3 SPA e-commerce demo for a fictional Rwandan
  gadget store. Built with **Vue 3 + Pinia + Vue Router + Axios + Tailwind v4**
  (assignment requirement). Pulls products from the Fake Store API (filtered to
  electronics + jewelery → "accessories"), displays prices in RWF (USD × 1300),
  and ships with a mock auth flow, wishlist, cart, mock card / MTN MoMo / Airtel
  Money checkout, route guards (login-required `/checkout`, `/profile/*`), and
  localStorage persistence for cart, wishlist, auth, and orders. Rwanda
  flag-inspired color palette (blue / yellow / green) and inline SVG icons.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
