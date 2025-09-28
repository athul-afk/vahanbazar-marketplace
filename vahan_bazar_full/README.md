# Vahan Bazar - Fullstack Scaffold

Structure:
- frontend/  (Vite + React + Tailwind)
- backend/   (Node.js + Express)
- database/  (Postgres schema + seed SQL)

How to run locally:
1. Frontend:
   cd frontend
   npm install
   npm run dev
   (Runs on Vite default port, e.g. http://localhost:5173)

2. Backend:
   cd backend
   npm install
   npm start
   (Runs on port 5000 by default)

The frontend expects backend APIs at /api — when developing locally, you can run the frontend with a proxy or use relative paths (CORS is enabled in backend).

Notes:
- Backend uses mock data from frontend/src/data/mock_bikes.js and stores used listings/bookings in memory (demo). For production, connect a real database and update models.
- The database/ folder contains PostgreSQL schema and seed SQL to create tables and insert sample bikes.
