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
- npm
- MongoDB (local or cloud)
- Git

## Quick setup

Backend
```bash
cd backend
cp .env.example .env    # set MONGO_URI, JWT_SECRET, PORT
npm install
npm start            # or: node server.js
```

Frontend
```bash
cd frontend
npm install
npm run dev             # default Vite dev server
```

API / Routes
See backend/routes/userRoutes.js for precise endpoints. Common paths used by the frontend:

- GET /api/users/userDetails — get users (requires Authorization: Bearer <token>)
- POST /api/auth/login
- POST /api/auth/register
- PUT /api/users/:id — update user
- PATCH /api/users/:id/block — block/unblock
Adjust based on actual route file.
