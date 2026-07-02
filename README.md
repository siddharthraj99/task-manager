# Task Manager — MERN Stack Application

A full-stack task management application built with MongoDB, Express, React, and Node.js. Features JWT authentication, complete task CRUD, filtering, search, and a modern glassmorphism UI.

## Features

- **Authentication**: Register, login, logout with JWT, protected routes, auto-logout on token expiry
- **Task Management**: Create, edit, delete, and mark tasks complete
- **Filtering & Search**: Filter by status and priority, search by title/description
- **Modern UI**: Glassmorphism design, gradient buttons, rounded cards, fully responsive

## Folder Structure

```
task-manager/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── .env.example
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   └── utils/
│       └── generateToken.js
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   ├── index.html
│   ├── src/
│   │   ├── main.jsx
│   │   └── App.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── api.js
│   └── styles/
│       └── global.css
│
└── README.md
```

## Tech Stack

**Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs, dotenv, cors
**Frontend:** React, Vite, React Router DOM, Axios, Context API

---

## 1. MongoDB Atlas Setup

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new **Cluster** (the free M0 tier works fine).
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, add your IP address, or `0.0.0.0/0` to allow access from anywhere (needed for Render deployment).
5. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/task-manager?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your database user credentials, and use this as your `MONGO_URI`.

---

## 2. Local Installation

### Clone and install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Configure environment variables

**backend/.env** (copy from `.env.example`):
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/task-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**frontend/.env** (copy from `.env.example`):
```
VITE_API_URL=http://localhost:5000/api
```

## 3. Running the Backend

```bash
cd backend
npm run dev
```

The API will start on `http://localhost:5000`. Test it by visiting `http://localhost:5000/api/health`.

## 4. Running the Frontend

```bash
cd frontend
npm run dev
```

The app will start on `http://localhost:5173`.

---

## 5. Deployment

### Deploying the Backend to Render

1. Push your code to a GitHub repository.
2. Go to [render.com](https://render.com) and create a **New Web Service**.
3. Connect your GitHub repo and select the `backend` folder as the root directory.
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables in the Render dashboard (from your `.env`):
   - `PORT` (Render sets this automatically, but you can leave your own as fallback)
   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `NODE_ENV=production`
   - `CLIENT_URL` — set this to your deployed frontend URL (e.g. `https://your-app.vercel.app`) once you have it
6. Deploy. Render will give you a URL like `https://task-manager-backend.onrender.com`.

### Deploying the Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Set the **Root Directory** to `frontend`.
3. Framework preset: **Vite**.
4. Add environment variable:
   - `VITE_API_URL` = `https://task-manager-backend.onrender.com/api` (your Render backend URL + `/api`)
5. Deploy. Vercel will give you a URL like `https://your-app.vercel.app`.

### Final step — update CORS

Once both are deployed, go back to your Render backend environment variables and set:
```
CLIENT_URL=https://your-app.vercel.app
```
Then redeploy the backend so CORS allows requests from your live frontend.

---

## 6. API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint         | Access  | Description                |
|--------|-------------------|---------|----------------------------|
| POST   | `/api/auth/register` | Public  | Register a new user        |
| POST   | `/api/auth/login`    | Public  | Login and receive JWT      |
| GET    | `/api/auth/me`        | Private | Get current user profile   |

**Register/Login body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

### Task Routes (`/api/tasks`) — all require `Authorization: Bearer <token>`

| Method | Endpoint                  | Description                              |
|--------|----------------------------|-------------------------------------------|
| GET    | `/api/tasks`               | Get all tasks (supports query params below) |
| GET    | `/api/tasks/:id`           | Get a single task by ID                   |
| POST   | `/api/tasks`               | Create a new task                         |
| PUT    | `/api/tasks/:id`           | Update a task                             |
| DELETE | `/api/tasks/:id`           | Delete a task                             |
| PATCH  | `/api/tasks/:id/complete`  | Toggle a task's completed status          |

**Query params for GET `/api/tasks`:**
- `status` — `pending` | `in-progress` | `completed`
- `priority` — `low` | `medium` | `high`
- `search` — text search on title/description
- `sortBy` — `dueDate` | `priority` (defaults to newest first)

**Create/Update task body:**
```json
{
  "title": "Finish report",
  "description": "Complete the quarterly report",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-07-15"
}
```

---

## 7. Data Models

**User**
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed with bcrypt)
- `timestamps`

**Task**
- `title` (String, required)
- `description` (String)
- `status` (`pending` | `in-progress` | `completed`, default `pending`)
- `priority` (`low` | `medium` | `high`, default `medium`)
- `dueDate` (Date)
- `user` (ObjectId, ref: User)
- `timestamps`

---

## License

This project was built as a bootcamp capstone assignment (Week 4 — Capstone Project & Deployment) and is free to use for learning purposes.
