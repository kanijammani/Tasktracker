# TaskFlow - MERN Stack Task Tracker

TaskFlow is a premium, high-performance Task Tracker web application built using the MERN (MongoDB, Express, React, Node.js) stack. It features a modern glassmorphic dark user interface with dynamic updates, REST APIs, and client-side sorting and filtering.

## ⚡ Features

- **Full CRUD Operations**: Create, view, edit, and delete tasks dynamically.
- **Glassmorphic UI**: Semi-transparent frost-glass card style with hover transitions, priority color tags, and glowing buttons.
- **Form Validation**: Client-side validation ensuring title limit constraints, and visual feedback for missing info.
- **Search, Filter & Sort**: Filter tasks instantly by Status or Priority; search text in titles and descriptions; sort by creation date, due date, or priority level.
- **Micro-animations & Toast Notifications**: Interactive alerts for success, error, and info updates.
- **Flexible Data Store**: Express REST API integrated with Mongoose / MongoDB.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Vanilla CSS, responsive grid layouts
- **Backend**: Node.js + Express.js (ES Modules syntax)
- **Database**: MongoDB (via Mongoose ODM)
- **Utilities**: `dotenv` (environment variables), `cors`, `concurrently` (simultaneous runtime)

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have the following installed on your system:
- **Node.js** (v16+ recommended)
- **MongoDB** (local server running on `mongodb://127.0.0.1:27017` or a MongoDB Atlas URI)

### 2. Installation
Install all dependencies for root, backend, and frontend with a single command:
```bash
npm run install-all
```

### 3. Environment Setup
Configure the environment variables by checking the `.env` template in `./backend/.env.example`.
Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tasktracker
```

### 4. Running the Application
To run the Express backend and React frontend concurrently, simply run:
```bash
npm run dev
```
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`

---

## 🌐 Public Deployment Guide

To deploy both frontend and backend publicly:

### Backend Deployment (e.g., Render, Railway, or Heroku)
1. Push the code repository to GitHub.
2. Link the repository to your host (e.g., Render Web Service).
3. Set the Root Directory to `backend`.
4. Add the Build Command: `npm install`.
5. Add the Start Command: `npm start`.
6. Add the environment variable `MONGO_URI` (e.g., MongoDB Atlas connection string).

### Frontend Deployment (e.g., Vercel, Netlify)
1. Link the repository to your host (e.g., Vercel).
2. Set the Root Directory to `frontend`.
3. Set the Build Command: `npm run build`.
4. Set the Output Directory: `dist`.
5. Add the environment variable `VITE_API_URL` pointing to your deployed backend API URL (e.g., `https://your-backend-api.onrender.com/api/tasks`).
