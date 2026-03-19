# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Monorepo for a contactbook application with two independent packages:

- `backend/` — NestJS REST API (TypeScript, port 3000)
- `frontend/` — React 19 + Vite + Tailwind CSS v4 (TypeScript)

All commands below must be run from within the respective subdirectory.

## Commands

```bash
# Backend (desde backend/)
cd backend && npm run start:dev   # Servidor de desarrollo con watch
cd backend && npm run build       # Compilar TypeScript
cd backend && npm test            # Unit tests (Jest, *.spec.ts en src/)
cd backend && npm run test:e2e    # E2E tests
cd backend && npm run lint        # ESLint con auto-fix

# Correr un solo test
cd backend && npx jest src/contacts/application/contacts.service.spec.ts

# Frontend (desde frontend/)
cd frontend && npm run dev        # Vite dev server con HMR
cd frontend && npm run build      # TypeScript check + build producción
cd frontend && npm run lint       # ESLint
```

## Arquitectura Hexagonal (backend)

Cada feature sigue esta estructura dentro de `src/<feature>/`:

```
src/contacts/
  domain/
    entities/        # Clases de dominio puras (sin dependencias de framework)
    ports/           # Interfaces/contratos: repositorios, servicios externos
  application/
    services/        # Casos de uso; orquestan dominio, dependen solo de ports
  infrastructure/
    adapters/        # Implementaciones concretas de los ports (e.g. repositorio in-memory)
    controllers/     # Controllers NestJS; adaptan HTTP → application services
```

**Regla crítica**: `domain/` no importa nada de `infrastructure/` ni de NestJS. La dependencia fluye hacia adentro: `infrastructure` → `application` → `domain`.

### Base de datos

Se usa un **array in-memory** como dummy DB (sin ORM ni base de datos real). Los repositorios viven en `infrastructure/adapters/` e implementan el port definido en `domain/ports/`.

## Principios de código

- **SOLID**: cada clase tiene una sola responsabilidad; depender de abstracciones (ports), no de implementaciones concretas.
- **Hexagonal**: el dominio es el núcleo; infrastructure es un detalle intercambiable.
- **KISS / DRY**: preferir soluciones simples y sin duplicación.

## Reglas de estilo (TypeScript)

- **Prohibido `any`** — usar tipos explícitos o `unknown` con narrowing.
- **Máximo 30 líneas por función** — extraer lógica a funciones auxiliares si se supera.
- **Un export por archivo** — cada archivo exporta una sola clase, interfaz o función principal.

## Frontend (React + Vite)

- Entry: `src/main.tsx` → `src/App.tsx`
- Tailwind CSS v4 via plugin `@tailwindcss/vite` (sin `tailwind.config.js`)
- Sin framework de tests configurado aún
