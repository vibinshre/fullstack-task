# TemplateHub – Mini SaaS Template Store

A full-stack web application built for the Gnxtace Technologies Software Engineer Intern Technical Assessment.

---

## 👤 Developer Info

- **Name:** [ Vibin sri R]
- **Email:** [rvibinshree@gmail.com]
- **GitHub:** https://github.com/vibinshre/fullstack-intern-task

---

## 🛠 Tech Stack

| Layer        | Technology                          |
|--------------|--------------------------------------|
| Frontend     | React.js (Vite), TailwindCSS         |
| Backend      | Node.js, Express.js                  |
| Database     | SQLite (via better-sqlite3)          |
| ORM          | Knex.js                              |
| Auth         | JWT + bcryptjs                       |
| HTTP Client  | Axios                                |

---

## 📁 Project Structure

```
fullstack-intern-task/
├── client/                        # React frontend
│   ├── src/
│   │   ├── api/index.js           # All Axios API calls
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TemplateCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state
│   │   ├── pages/
│   │   │   ├── Register.jsx       # /register
│   │   │   ├── Login.jsx          # /login
│   │   │   ├── Templates.jsx      # /templates
│   │   │   └── Favorites.jsx      # /favorites
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/                        # Node.js + Express backend
    ├── src/
    │   ├── db/
    │   │   ├── knex.js            # DB connection
    │   │   ├── migrations.js      # Creates tables
    │   │   └── seed.js            # Seeds 8 templates
    │   ├── middleware/
    │   │   └── auth.js            # JWT middleware
    │   ├── routes/
    │   │   ├── auth.js            # /api/auth/*
    │   │   ├── templates.js       # /api/templates/*
    │   │   └── favorites.js       # /api/favorites/*
    │   └── index.js
    ├── .env
    └── package.json
```

---

## 🚀 HOW TO RUN IN VS CODE (Step-by-Step)

### ✅ Prerequisites

Install these first:
- **Node.js v18+** → https://nodejs.org
- **VS Code** → https://code.visualstudio.com

Check in terminal:
```bash
node -v
npm -v
```

---

### Step 1 — Open Project in VS Code

1. Extract the ZIP file
2. Open **VS Code**
3. Click **File → Open Folder**
4. Select the `fullstack-intern-task` folder
5. You'll see `client/` and `server/` folders in the sidebar

---

### Step 2 — Open Two Terminals

Press **Ctrl + `** to open a terminal.
Click the **+** button to open a second terminal.

One terminal for backend, one for frontend.

---

### Step 3 — Backend Setup (Terminal 1)

```bash
cd server
npm install
npm run seed
npm run dev
```

✅ Expected output:
```
✅ Users table created
✅ Templates table created
✅ Favorites table created
✅ Seeded 8 templates successfully!
✅ Server running on http://localhost:5000
```

> Keep this terminal running — do NOT close it.

---

### Step 4 — Frontend Setup (Terminal 2)

```bash
cd client
npm install
npm run dev
```

✅ Expected output:
```
  VITE v5.x  ready

  ➜  Local:   http://localhost:5173/
```

---

### Step 5 — Open in Browser

Go to: **http://localhost:5173**

- Register a new account
- Browse templates
- Click ❤️ to favorite any template
- View your favorites at /favorites

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint            | Description        | Auth |
|--------|---------------------|--------------------|------|
| POST   | /api/auth/register  | Register new user  | No   |
| POST   | /api/auth/login     | Login, returns JWT | No   |

### Templates
| Method | Endpoint                        | Description                         | Auth |
|--------|---------------------------------|-------------------------------------|------|
| GET    | /api/templates                  | List all (?search=&category=)       | No   |
| GET    | /api/templates/:id              | Get single template                 | No   |
| GET    | /api/templates/categories/all   | Get all categories                  | No   |

### Favorites
| Method | Endpoint                   | Description                     | Auth      |
|--------|----------------------------|---------------------------------|-----------|
| POST   | /api/favorites/:templateId | Toggle add/remove favorite      | ✅ Bearer |
| GET    | /api/favorites             | Get user's favorited templates  | ✅ Bearer |

---

## ✅ Features Implemented

**Required:**
- [x] User Registration with bcrypt password hashing
- [x] User Login with JWT
- [x] JWT stored in localStorage
- [x] Axios with Authorization header for all protected calls
- [x] /register, /login, /templates, /favorites pages
- [x] Template cards with image, title, description, favorite button
- [x] Favorite toggle (add/remove) — already-favorited shown in red
- [x] Auth redirect — /favorites only for logged-in users
- [x] Input validation + proper HTTP status codes
- [x] 8 seeded sample templates

**Bonus:**
- [x] Search templates by name/description
- [x] Filter by category
- [x] Logout button
- [x] Protected routes with redirect

---

## 🗄 Database Schema

**users** — `id | name | email | password | created_at`

**templates** — `id | name | description | thumbnail_url | category | created_at`

**favorites** — `id | user_id (FK) | template_id (FK) | created_at` — UNIQUE(user_id, template_id)

---

## 📝 Notes

- SQLite DB file is auto-created at `server/database.sqlite` on first run
- Run `npm run seed` only once (skips automatically if templates exist)
- Vite proxies all `/api` calls to `http://localhost:5000` automatically
