# 🛡️ Smart Complaint Management System

AI-Powered MERN Stack application for online complaint registration and management.

## 🚀 Tech Stack
- **Frontend**: React.js, React Router, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI**: Anthropic Claude API
- **Auth**: JWT + bcryptjs

---

## 📁 Project Structure
```
smart-complaint-system/
├── backend/
│   ├── config/         # DB connection
│   ├── controllers/    # Business logic
│   ├── middleware/      # Auth middleware
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── .env            # Environment variables
│   └── server.js       # Entry point
└── frontend/
    ├── public/
    └── src/
        ├── components/ # Navbar
        ├── context/    # Auth context
        ├── pages/      # All page components
        └── utils/      # Axios instance
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or Atlas URL)
- Anthropic API Key (https://console.anthropic.com)

---

### 1️⃣ Backend Setup

```bash
cd backend
npm install
```

Edit `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/complaint_system
JWT_SECRET=your_secret_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

Start backend:
```bash
npm run dev
```
Backend runs at: `http://localhost:5000`

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```
Frontend runs at: `http://localhost:3000`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| POST | /api/complaints | Add complaint |
| GET | /api/complaints | Get all complaints |
| GET | /api/complaints/:id | Get complaint by ID |
| PUT | /api/complaints/:id | Update complaint status |
| DELETE | /api/complaints/:id | Delete complaint |
| GET | /api/complaints/search?location=X | Search by location |
| POST | /api/ai/analyze | Run AI analysis |

---

## 🤖 AI Features
- **Priority Detection**: Low / Medium / High / Critical
- **Department Suggestion**: Jal Board, NPCL, PWD, Municipal Corporation, etc.
- **Auto Summary**: Concise complaint summary
- **Auto Response**: Polite automated user response

---

## 🔐 Authentication
- JWT tokens (7-day expiry)
- bcrypt password hashing
- Protected routes (frontend + backend)

---

## 🌐 Deployment (Render)
1. Push both `backend/` and `frontend/` to GitHub
2. Create a Web Service on Render for backend (set env vars)
3. Create a Static Site on Render for frontend (set `REACT_APP_API_URL`)
4. Update MongoDB to Atlas for cloud DB

---

## 👨‍💻 Author
B.Tech 4th Semester — AI Driven Full Stack Development (AI308B)
