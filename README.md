# 🌿 Arvyax Wellness Platform

A full-stack wellness session platform built with the **MERN stack** (MongoDB, Express, React, Node.js).  
Users can register/login, create wellness sessions, auto-save drafts, publish them, and view published sessions.

---

## ✨ Features
- 🔐 **Authentication** (Register/Login with JWT & bcrypt)
- 📄 **Session Management**
  - Save as Draft
  - Publish sessions
  - Auto-save drafts after 5s inactivity
- 🖥️ **Frontend**
  - React + Vite + Tailwind CSS
  - Protected routes for session management
  - Session Editor with auto-save and publish
  - Session Detail View (fetches JSON content from `json_file_url`)
- 📦 **Backend**
  - Node.js + Express
  - MongoDB with Mongoose
  - RESTful API with JWT auth
- 📊 **Database**
  - User schema
  - Session schema with status (`draft` or `published`)
- 🎨 **UI**
  - Responsive Tailwind CSS design
  - Toast notifications for feedback

---

## 📂 Folder Structure
```
arvyax-wellness/
  backend/
    models/
    routes/
    middleware/
    server.js
    package.json
    .env.example
  frontend/
    public/
    src/
      pages/
      components/
      context/
      hooks/
      App.jsx
      main.jsx
    package.json
    vite.config.js
    eslint.config.js
    .env.example
README.md
```

---

## ⚙️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Auth:** JWT + bcrypt

---

## ▶️ Running Locally

### 1. Clone Repo
```bash
git clone https://github.com/your-username/arvyax-wellness.git
cd arvyax-wellness
```

### 2. Setup Backend
```bash
cd backend
cp .env.example .env
# Fill in MongoDB URI + JWT secret
npm install
npm run dev
```

Backend will run at `http://localhost:3000`

### 3. Setup Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend will run at `http://localhost:5173`

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` – Register user
- `POST /api/auth/login` – Login and get JWT

### Sessions
- `GET /api/sessions` – Get all published sessions (public)
- `GET /api/my-sessions` – Get logged-in user’s sessions
- `GET /api/my-sessions/:id` – Get one session by ID (must be owner)
- `POST /api/my-sessions/save-draft` – Save or update a draft
- `POST /api/my-sessions/publish` – Publish a session

---

## 🧪 Example JSON File (for `json_file_url`)

You can use this live JSON file hosted on GitHub Gist:  
[meditation-session.json](https://gist.githubusercontent.com/aaydube/f78cccd67cf01dad79f3df44a60703fc/raw/c069f9605832505b33318f68dd8b911940e701c3/meditation-session.json)

```json
{
  "title": "10-Minute Morning Meditation",
  "author": "Wellness App",
  "duration_seconds": 600,
  "steps": [
    {
      "order": 1,
      "instruction": "Begin in a comfortable seated position. Close your eyes and take a few deep breaths.",
      "duration": 60
    },
    {
      "order": 2,
      "instruction": "Focus on your natural breathing rhythm. Don't try to change it, just observe.",
      "duration": 480
    },
    {
      "order": 3,
      "instruction": "Gently bring your awareness back to the room. Wiggle your fingers and toes before slowly opening your eyes.",
      "duration": 60
    }
  ]
}
```

---

## ✅ Evaluation Criteria
- Secure auth & JWT handling
- Clean backend API design
- Clear React components & routing
- Auto-save + session publishing working
- Database schema design

---

## 📜 License
MIT License © 2025
