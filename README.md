
# 🚀 MERN Task Management Application

A full-stack Task Management Application built using the MERN stack with Redux Toolkit and JWT Authentication.

This project demonstrates clean architecture, REST API design, centralized state management, authentication handling, and scalable folder structure.
---

## 📌 Features

### 🔐 Authentication
- User Registration
- User Login
- Password Hashing (bcrypt)
- JWT Authentication
- Protected Routes
- Secure Token Handling

### 📋 Task Management
- Create Task
- Update Task
- Delete Task
- Toggle Complete / Pending
- Filter Tasks (All / Completed / Pending)
 
### 📊 Dashboard
- Welcome Message
- Task Summary:
  - Total Tasks
  - Completed Tasks
  - Pending Tasks

### 🛠 State Management (Redux Toolkit)
- Centralized Auth State
- Centralized Task State
- Async Thunks for API Calls
- Loading States
- Error Handling
- No Prop Drilling

---

## 🏗 Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

---

## 🔐 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored securely in Redux state
4. Token sent in Authorization header
5. Backend verifies token via middleware

---

## 📡 API Documentation

### Auth Routes

POST `/api/auth/register`  
POST `/api/auth/login`

### Task Routes (Protected)

GET `/api/tasks`  
POST `/api/tasks`  
PUT `/api/tasks/:id`  
DELETE `/api/tasks/:id`  
PATCH `/api/tasks/:id/status`

---

## 🗄 Database Schema

### User
- name
- email
- password (hashed)
- createdAt

### Task
- title
- description
- status (pending / completed)
- userId
- createdAt

---