# Core Ledger

A core bookkeeping MVP split into a Vue + Tailwind + TypeScript PWA frontend and a Next.js + Mongoose backend.

## Structure

- `frontend/`: Vue 3 + Vite + Tailwind + PWA.
- `backend/`: Next.js + Mongoose + Tailwind + TypeScript (with a Vue micro-widget example).

## Getting started

```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
npm install
npm run dev
```

## Environment

Create a `backend/.env.local` file with:

```
MONGODB_URI="mongodb://localhost:27017/ledger"
```
