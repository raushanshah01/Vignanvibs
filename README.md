# VignanVibe

Full-stack project with a Vite + React frontend and a Node/Express backend.

Repository structure (top-level)

- backend/ — Node + Express API, controllers, models, routes
- frontend/ — Vite + React UI (MUI used in dashboard components)

Prerequisites

- Node.js (v16+ recommended)
- npm or yarn
- MongoDB (if you run backend with local Mongo)

Quick setup (Windows PowerShell)

1) Install dependencies

```powershell
cd frontend
npm install

cd ../backend
npm install
```

2) Create env files

Copy `backend/.env.example` to `backend/.env` and fill in real values (MONGO_URI, JWT_SECRET, etc).

3) Run dev servers

Frontend (Vite):

```powershell
cd frontend
npm run dev
```

Backend (Node):

```powershell
cd backend
npm run dev
```

Tips

- Frontend dev server runs by default on http://localhost:5173
- Backend default port is 5000 (see `backend/.env.example`) — update as needed
- If you need to proxy API calls, configure Vite or add CORS on the backend

Environment variables

Required (backend):
- PORT - port backend listens on
- MONGO_URI - MongoDB connection string
- JWT_SECRET - secret for signing JWT tokens
- CLIENT_URL - URL of frontend (for CORS, emails, etc)

Useful additions

- `backend/.env.example` — provided
- Add `concurrently` and a root-level `start` script to run both servers together
- Add CI workflow for linting/tests

Troubleshooting

- "Failed to resolve import" in Vite: check relative import paths and file names (case-sensitive on some OS)
- Mongo connection issues: ensure Mongo is running or the connection string is correct

Contact / Contributing

Open issues or pull requests on the repository. Add a `LICENSE` if you plan to publish the project.
