# 🟢 Zerodha Clone

A full-stack stock trading dashboard clone built with React, Node.js, Express, and MongoDB — featuring complete authentication, authorization, and a live trading dashboard with holdings, positions, and orders.

---

## 🖥️ Live Demo

| App | URL |
|---|---|
| Frontend (Login/Signup) | _coming soon_ |
| Dashboard | _coming soon_ |
| Backend API | _coming soon_ |

---

## 📁 Project Structure

```
ZerodhaClone/
├── frontend/       → Landing page, Login & Signup (React)
├── dashboard/      → Trading dashboard with protected routes (React)
└── backend/        → REST API with authentication (Node.js + Express)
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Axios |
| Dashboard | React, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT (JSON Web Tokens), bcrypt |
| Session | Cookie-based with `withCredentials` |
| Deployment | AWS Amplify (Frontend & Dashboard), AWS EC2 (Backend) |

---

## ✨ Features

- 🔐 User Signup & Login with JWT authentication
- 🍪 Cookie-based session management
- 🛡️ Protected dashboard routes (unauthorized users redirected to login)
- 🔒 Backend API authorization middleware on all data routes
- 📈 Holdings, Positions, Orders tracking
- 💰 Buy & Sell order placement
- 🚪 Logout with cookie clearing
- 🌍 Environment variable based URL management for easy deployment

---

## 🔐 Auth Flow

```
User visits Dashboard
        ↓
ProtectedRoute calls /verify on backend
        ↓
Valid JWT cookie → Dashboard renders ✅
No cookie / invalid → Redirect to /login ✅
        ↓
Login → backend sets JWT cookie
        ↓
Redirect to Dashboard ✅
        ↓
Logout → cookie cleared → Redirect to Login ✅
```

---

## 🚀 Running Locally

### Prerequisites
- Node.js installed
- MongoDB connection URL
- Three terminals open

---

### 1. Clone the repo

```bash
git clone https://github.com/Patramanish141/ZerodhaClone.git
cd ZerodhaClone
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```
PORT=3002
MONGO_URL=your_mongodb_connection_url
TOKEN_KEY=your_jwt_secret_key
```

Start the backend:
```bash
node index.js
```

---

### 3. Setup Frontend

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:
```
PORT=3000
REACT_APP_BACKEND_URL=http://localhost:3002
REACT_APP_DASHBOARD_URL=http://localhost:3001
REACT_APP_FRONTEND_URL=http://localhost:3000
```

Start the frontend:
```bash
npm start
```

---

### 4. Setup Dashboard

```bash
cd dashboard
npm install
```

Create a `.env` file inside `dashboard/`:
```
PORT=3001
REACT_APP_BACKEND_URL=http://localhost:3002
REACT_APP_FRONTEND_URL=http://localhost:3000
```

Start the dashboard:
```bash
npm start
```

---

### ✅ All three running:

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Dashboard | http://localhost:3001 |
| Backend | http://localhost:3002 |

---

## ☁️ Deploying on AWS Amplify

### Deploy Frontend & Dashboard on AWS Amplify

Amplify is used to deploy both the `frontend` and `dashboard` React apps.

#### Step 1 — Login to AWS Console
Go to [aws.amazon.com](https://aws.amazon.com) and open **AWS Amplify**.

#### Step 2 — Create a new app
- Click **New App → Host Web App**
- Connect your GitHub account
- Select repository: `ZerodhaClone`

#### Step 3 — Deploy Frontend
- Select branch: `main`
- Set root directory: `frontend`
- Under **Build settings**, set:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: build
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```
- Under **Environment variables**, add:
```
REACT_APP_BACKEND_URL=https://your-backend-url
REACT_APP_DASHBOARD_URL=https://your-dashboard-amplify-url
REACT_APP_FRONTEND_URL=https://your-frontend-amplify-url
```
- Click **Save and Deploy**

#### Step 4 — Deploy Dashboard
- Create another Amplify app
- Same repo, same branch
- Set root directory: `dashboard`
- Same build settings as above
- Add environment variables:
```
REACT_APP_BACKEND_URL=https://your-backend-url
REACT_APP_FRONTEND_URL=https://your-frontend-amplify-url
```
- Click **Save and Deploy**

#### Step 5 — Deploy Backend
AWS Amplify is for static/React apps only. Deploy your **Express backend** separately on:
- **AWS EC2** — full control, manual setup
- **Render** — easier, free tier available
- **Railway** — simplest, free tier available

After deploying backend, update the `REACT_APP_BACKEND_URL` environment variable in both Amplify apps with the real backend URL.

---

## 📌 Environment Variables Summary

### backend/.env
```
PORT=3002
MONGO_URL=
TOKEN_KEY=
```

### frontend/.env
```
PORT=3000
REACT_APP_BACKEND_URL=
REACT_APP_DASHBOARD_URL=
REACT_APP_FRONTEND_URL=
```

### dashboard/.env
```
PORT=3001
REACT_APP_BACKEND_URL=
REACT_APP_FRONTEND_URL=
```

---

## 📡 API Endpoints

| Method | Route | Access | Description |
|---|---|---|---|
| POST | /signup | Public | Register new user |
| POST | /login | Public | Login user |
| POST | /logout | Public | Logout user |
| POST | /verify | Public | Verify JWT token |
| GET | /allHoldings | Protected | Get all holdings |
| GET | /allPositions | Protected | Get all positions |
| GET | /allOrders | Protected | Get all orders |
| POST | /newOrder | Protected | Place a buy order |
| POST | /sellOrder | Protected | Place a sell order |

---

## 👨‍💻 Author

**Manish Patra**
GitHub: [@Patramanish141](https://github.com/Patramanish141)

---

## 📄 License

This project is for educational purposes only and is not affiliated with Zerodha.
