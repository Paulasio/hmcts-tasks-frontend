hmcts_task/frontend/README.md
# HMCTS Tasks Frontend

A simple React + Vite frontend for HMCTS caseworkers to manage their tasks.

---

##  Features
- Create, view, update, and delete tasks
- Connects to the backend API (`http://localhost:8080`)
- User-friendly interface built with React
- CORS support enabled via backend config

---

## Getting Started

### Prerequisites
- Node.js 18+ (Node.js 22 LTS recommended)
- npm

### Run Locally

```bash
cd frontend
npm install
npm run dev


Frontend will start at:
http://localhost:5173
 (or sometimes 5174 if 5173 is already taken)

Environment Config

The frontend reads the backend API URL from .env.

Example .env file:

VITE_API_URL=http://localhost:8080/api

Available Scripts

npm run dev → start dev server

npm run build → build for production

npm run preview → preview production build

🗄Tech Stack

React 18 + Vite

Fetch API for backend requests

Node.js + npm


