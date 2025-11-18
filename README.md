Simple full‑stack app (frontend + backend) for user management.

## Tech stack
- Frontend: Vite + React
- Backend: Node.js + Express + MongoDB
- Auth: JWT

## Features
- User registration & login
- Dashboard to view, edit, block/unblock users
- Protected API routes (Bearer token)

## Prerequisites
- Node.js (16+)
- npm or yarn
- MongoDB (local or cloud)
- Git

## Quick setup

Backend
```bash
cd backend
cp .env.example .env    # set MONGO_URI, JWT_SECRET, PORT
npm install
npm run dev             # or: node server.js
