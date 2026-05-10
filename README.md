# WalletFlow

WalletFlow is a modern personal finance dashboard built with Next.js 15, TypeScript, TailwindCSS, shadcn-style components, Prisma, PostgreSQL, Framer Motion, Recharts and Auth.js.

## Features

- Lifestyle dashboard with monthly balance, traffic light health state and animated finance cards.
- Donut, line and heatmap visualizations for spending behavior.
- Fast two-step expense modal with React Hook Form and Zod.
- Visual history with filters, search and elegant pagination.
- Savings goals, category budgets, automatic insights and settings.
- Prisma schema for users, categories, transactions, budgets, goals, summaries and insights.
- Docker Compose PostgreSQL setup and realistic seed data.

## Local Setup

```bash
npm install
cp .env.example .env
docker-compose up -d
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

## Environment

```bash
DATABASE_URL="postgresql://walletflow:walletflow@localhost:5432/walletflow?schema=public"
AUTH_SECRET="replace-with-a-strong-secret"
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""
NEXTAUTH_URL="http://localhost:3000"
```

Google OAuth is optional. Without credentials, the app keeps the demo experience available and the Prisma/Auth.js wiring ready.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run prisma:migrate` applies database migrations.
- `npm run prisma:seed` loads demo financial data.
- `npm run db:studio` opens Prisma Studio.

## Architecture

```text
src/app            App Router pages, auth route and global shell
src/components     Reusable UI, layout and feature components
src/data           Demo data for the local product experience
src/hooks          Client-side hooks
src/lib            Prisma, Auth.js, insights, formatting and utilities
src/store          Zustand app state
prisma             Schema and seed data
```

The demo UI is data-driven, so swapping mock data for Prisma queries or server actions is straightforward.
