# Task Manager

A full-stack Task Manager application built with **React** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## Stack

| Layer    | Technology                      |
|----------|---------------------------------|
| Frontend | React 18, CRA, Fetch API        |
| Backend  | Node.js, Express 4              |
| Database | MongoDB via Mongoose            |
| Docker   | Docker Compose (optional)       |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/   # Route handler logic
│   │   ├── middleware/    # Error handler
│   │   ├── models/        # Mongoose Task schema
│   │   ├── routes/        # Express routers
│   │   ├── app.js         # Express app setup
│   │   ├── db.js          # MongoDB connection
│   │   └── server.js      # Entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React UI components
│   │   ├── hooks/         # useTasks custom hook
│   │   ├── services/      # API fetch wrapper
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ and **npm**
- **MongoDB** running locally on port `27017`
  - Install: https://www.mongodb.com/try/download/community
  - Or use MongoDB Atlas (update `MONGODB_URI` accordingly)

---

## Setup & Run (Manual)

### 1. Backend

```bash
cd backend
cp .env.example .env        # edit if needed
npm install
npm run dev                 # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start                   # starts on http://localhost:3000
```

The frontend proxies `/tasks` to `http://localhost:5000` via `"proxy"` in `package.json`.

---

## Setup & Run (Docker — optional bonus)

Make sure Docker Desktop is running, then from the project root:

```bash
docker compose up --build
```

| Service  | URL                    |
|----------|------------------------|
| Frontend | http://localhost:3000  |
| Backend  | http://localhost:5000  |
| MongoDB  | localhost:27017        |

---

## API Reference

Base URL: `http://localhost:5000`

### GET /tasks
Returns all tasks. Optional query param: `?status=completed` or `?status=incomplete`

**Response 200**
```json
{ "data": [ { "id": "...", "title": "...", "completed": false, "createdAt": "..." } ] }
```

### POST /tasks
Create a new task.

**Body** `{ "title": "Buy groceries" }`

**Response 201**
```json
{ "data": { "id": "...", "title": "Buy groceries", "completed": false, "createdAt": "..." } }
```

### PATCH /tasks/:id
Update a task's `completed` status or `title`.

**Body** `{ "completed": true }` or `{ "title": "New title" }` or both.

**Response 200**
```json
{ "data": { "id": "...", "title": "...", "completed": true, "createdAt": "..." } }
```

### DELETE /tasks/:id
Delete a task.

**Response 200**
```json
{ "message": "Task deleted successfully" }
```

---

## Features

### Core
- [x] View all tasks
- [x] Add a new task (with validation)
- [x] Mark task as completed / incomplete
- [x] Delete a task
- [x] Loading and error states

### Bonus
- [x] Filter by All / Active / Completed
- [x] Edit task title inline
- [x] Persist tasks in MongoDB (survives server restarts)
- [x] Docker Compose setup

---

## Assumptions & Trade-offs

- **In-repository .env.example**: The `.env` file is gitignored; developers copy `.env.example` and set their own `MONGODB_URI`.
- **No auth**: The assignment is scoped to task CRUD; authentication was intentionally omitted.
- **CRA proxy**: The React dev server proxies `/tasks` to avoid CORS configuration during local development. In production (Docker), nginx handles the proxy instead.
- **Mongoose `toJSON` transform**: The `_id` field is mapped to `id` in all responses so the frontend works with a consistent, clean API shape.
- **Optimistic-free updates**: State is updated after a successful API call (not optimistically) for correctness. Given the small scope, the slight UX delay is acceptable.
- **No pagination**: The task list is un-paginated; acceptable for this exercise scope.
