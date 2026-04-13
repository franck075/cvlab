# CVLab

Plateforme de création, analyse et matching de CV pour le marché ivoirien.

Monorepo **pnpm + Turborepo** avec :

- **`apps/web`** — Frontend Next.js 16 (App Router, React 19, NextAuth v5)
- **`apps/api`** — Backend NestJS 11 (Prisma, BullMQ, JWT, Swagger)
- **`packages/database`** — Schema Prisma + client partagé
- **`packages/types`** — Types et DTOs partagés

## Stack

| Couche       | Technologie                                          |
| ------------ | ---------------------------------------------------- |
| Frontend     | Next.js 16, React 19, Tailwind 4, Radix UI, Zustand  |
| Backend      | NestJS 11, Prisma 6, BullMQ, Pino, Swagger           |
| Database     | PostgreSQL 16                                        |
| Cache/Queues | Redis 7                                              |
| Auth         | NextAuth v5 (front) + JWT partagé (back)             |
| IA           | Google Gemini (principal), Anthropic Claude (backup) |
| Paiement     | CinetPay (Mobile Money + cartes)                     |

## Prérequis

- **Node.js** ≥ 20 (recommandé 22, voir `.nvmrc`)
- **pnpm** ≥ 10 (activé via `corepack enable`)
- **Docker Desktop** (PostgreSQL + Redis en local)

## Démarrage rapide

```bash
# 1. Installer les dépendances
pnpm install

# 2. Copier et configurer les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec tes clés

# 3. Démarrer Postgres + Redis
pnpm docker:up

# 4. Générer le client Prisma + migrer la base
pnpm db:generate
pnpm db:migrate
pnpm db:seed

# 5. Lancer web + api en parallèle
pnpm dev
```

- Web : <http://localhost:3000>
- API : <http://localhost:3001/api>
- Swagger : <http://localhost:3001/api/docs>
- MailHog (emails dev) : <http://localhost:8025>
- Prisma Studio : `pnpm db:studio`

## Scripts utiles

| Script              | Description                                 |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Lance web + api (Turborepo)                 |
| `pnpm dev:web`      | Lance uniquement le frontend                |
| `pnpm dev:api`      | Lance uniquement le backend                 |
| `pnpm build`        | Build tous les packages                     |
| `pnpm typecheck`    | Vérifie les types                           |
| `pnpm lint`         | Lint tous les packages                      |
| `pnpm test`         | Tests Jest                                  |
| `pnpm db:migrate`   | Crée et applique une migration Prisma       |
| `pnpm db:seed`      | Seed la base                                |
| `pnpm db:studio`    | Ouvre Prisma Studio                         |
| `pnpm db:reset`     | Reset complet de la base                    |
| `pnpm docker:up`    | Démarre Postgres + Redis + MailHog          |
| `pnpm docker:down`  | Stoppe les services Docker                  |

## Architecture

```
cvlab/
├── apps/
│   ├── web/                    # Next.js (front + NextAuth)
│   │   ├── src/
│   │   │   ├── app/            # App Router
│   │   │   ├── components/
│   │   │   ├── lib/
│   │   │   └── store/
│   │   └── package.json
│   │
│   └── api/                    # NestJS
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── config/         # Validation env (Zod)
│       │   ├── prisma/         # PrismaModule + Service
│       │   ├── auth/           # JWT validation, guards, decorators
│       │   ├── health/         # Health/readiness checks
│       │   └── common/         # Filters, interceptors, pipes
│       └── package.json
│
├── packages/
│   ├── database/               # Prisma schema + client
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   └── src/index.ts        # Export PrismaClient
│   │
│   └── types/                  # DTOs et types partagés
│       └── src/
│
├── docker-compose.dev.yml      # Postgres + Redis + MailHog
├── turbo.json                  # Pipeline Turborepo
├── pnpm-workspace.yaml
└── package.json
```

## Authentification (vue d'ensemble)

```
Browser ──login──▶ Next.js (NextAuth v5)
                        │
                        └─signe JWT (NEXTAUTH_SECRET)─▶ Cookie

Browser ──API call avec Bearer JWT──▶ NestJS (JwtAuthGuard)
                                          │
                                          └─vérifie avec JWT_SECRET
                                            (= NEXTAUTH_SECRET)
```

**Important** : `JWT_SECRET` (Nest) et `NEXTAUTH_SECRET` (Next) doivent avoir
**la même valeur** pour que la vérification fonctionne.

## Documentation projet

- [`CONTEXT.md`](./CONTEXT.md) — Vision produit
- [`CAHIER_DES_CHARGES.md`](./CAHIER_DES_CHARGES.md) — Spécifications fonctionnelles
- [`CHARTE_GRAPHIQUE.md`](./CHARTE_GRAPHIQUE.md) — Design system

## Roadmap technique

- [x] **Phase 0** — Setup monorepo (pnpm + turbo + docker + scaffolds)
- [ ] Phase 1 — Fondations backend (Prisma migrations, auth JWT, swagger)
- [ ] Phase 2 — Modules métier core (CV, AI, Payment + queues BullMQ)
- [ ] Phase 3 — Jobs board + matching + cron scraping
- [ ] Phase 4 — Applications, cover letters, interviews, notifications
- [ ] Phase 5 — Admin panel
- [ ] Phase 6 — Intégration front (React Query + client typé)
- [ ] Phase 7 — Tests, Docker prod, déploiement VPS
