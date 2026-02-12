# 🚀 Scalable Task Management API  
### Full Stack Application – FastAPI + React

A production-ready full-stack application demonstrating secure authentication, role-based access control, and complete CRUD operations using modern backend and frontend technologies.

---

## 📌 Project Overview

This project is a scalable Task Management System built using:

- **FastAPI** for high-performance backend APIs
- **React.js** for dynamic frontend UI
- **SQLAlchemy ORM** for database operations
- **JWT Authentication** for secure access
- **Role-Based Access Control (RBAC)** for admin/user permissions

The system supports secure user registration, login, protected routes, and task management with proper authorization controls.

---

## 🧱 Architecture Overview

Frontend (React)
↓
Axios API Calls (JWT Token)
↓
FastAPI Backend
↓
SQLAlchemy ORM
↓
SQLite Database


---

## ✨ Core Features

### 🔐 Authentication & Security
- JWT-based authentication
- Secure password hashing using bcrypt
- Protected routes with token validation
- Role-based access control (Admin/User)

### 📦 Task Management
- Create Tasks
- View Tasks
- Delete Tasks (Admin only)
- Versioned REST API (`/api/v1`)

### 📄 API Documentation
- Interactive Swagger UI
- OpenAPI schema auto-generated

---

## 🛠 Technology Stack

### Backend
- FastAPI
- Python 3.10+
- SQLAlchemy
- Passlib (bcrypt)
- Python-Jose (JWT)
- Pydantic

### Frontend
- React.js
- Axios
- React Router DOM

### Database
- SQLite (Development)

---

## 📂 Project Structure


---

## 🔐 Authentication Flow

1. User registers with email & password
2. Password is hashed using bcrypt
3. User logs in
4. JWT access token is generated
5. Frontend stores token in localStorage
6. Token is sent in Authorization header
7. Protected endpoints validate token

---

## ▶️ Local Development Setup

---

### 🔹 Backend Setup

#### 1. Navigate to backend
```bash
cd backend

Author

Mansi Reddy
Backend Developer | FastAPI | React | Full Stack Developer


---

After pasting:

1. Save the file  
2. Run:
   ```bash
   git add README.md
   git commit -m "Add professional README"
   git push
