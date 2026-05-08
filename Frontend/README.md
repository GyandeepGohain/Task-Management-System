# Task Management System with RBAC

A full-stack Task Management application built using the MERN stack with JWT Authentication and Role-Based Access Control (RBAC).

---

## Tech Stack

| Layer          | Technology                                            |
| -------------- | ----------------------------------------------------- |
| Frontend       | React (Vite), React Router DOM, Axios, React Toastify |
| Backend        | Node.js, Express.js                                   |
| Database       | MongoDB Atlas                                         |
| Authentication | JWT                                                   |
| Charts         | Recharts                                              |

---

## Project Structure

```bash
PROJ/
├── Backend/
│   ├── Config/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Models/
│   ├── Routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <repository-url>
cd PROJ
```

---

# Backend Setup

## Install Dependencies

```bash
cd Backend
npm install
```

## Create `.env` File

```env
PORT=8000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

## Start Backend

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:8000
```

---

# Frontend Setup

## Install Dependencies

```bash
cd frontend
npm install
```

## Start Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Authentication

The project uses JWT-based authentication.

Protected routes require:

```http
Authorization: Bearer <token>
```

---

# API Endpoints

Base URL:

```bash
http://localhost:8000/api
```

---

## Auth Routes

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| POST   | `/auth/register` | Register user      |
| POST   | `/auth/login`    | Login user         |
| GET    | `/auth/me`       | Get logged in user |

---

## Task Routes

| Method | Endpoint     | Access                |
| ------ | ------------ | --------------------- |
| GET    | `/tasks`     | Get tasks             |
| GET    | `/tasks/:id` | Get single task       |
| POST   | `/tasks`     | Admin only            |
| PUT    | `/tasks/:id` | Admin / Assigned User |
| DELETE | `/tasks/:id` | Admin only            |

---

## User Routes

| Method | Endpoint     | Access     |
| ------ | ------------ | ---------- |
| GET    | `/users`     | Admin only |
| GET    | `/users/:id` | Admin only |
| DELETE | `/users/:id` | Admin only |

---

# Sample Request & Response

## Register User

### Request

```http
POST /api/auth/register
```

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "role": "employee"
}
```

### Response

```json
{
  "success": true,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "employee",
  "token": "jwt_token"
}
```

---

## Login User

### Request

```http
POST /api/auth/login
```

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

### Response

```json
{
  "success": true,
  "token": "jwt_token"
}
```

---

## Create Task

### Request

```http
POST /api/tasks
```

```json
{
  "title": "Build Dashboard",
  "description": "Create dashboard UI",
  "assignedTo": "user_id",
  "status": "Todo"
}
```

### Response

```json
{
  "_id": "task_id",
  "title": "Build Dashboard",
  "status": "Todo"
}
```

---

## Update Task Status

### Request

```http
PUT /api/tasks/:id
```

```json
{
  "status": "Completed"
}
```

### Response

```json
{
  "message": "Task updated successfully"
}
```

---

# Role Permissions

| Feature      | Admin     | Employee       |
| ------------ | --------- | -------------- |
| Create Task  | ✅         | ❌              |
| View Tasks   | All Tasks | Assigned Tasks |
| Update Task  | ✅         | Status Only    |
| Delete Task  | ✅         | ❌              |
| Manage Users | ✅         | ❌              |

---

# Environment Variables

| Variable   | Description               |
| ---------- | ------------------------- |
| PORT       | Backend server port       |
| MONGO_URI  | MongoDB connection string |
| JWT_SECRET | JWT secret key            |
| JWT_EXPIRE | JWT token expiry          |
| NODE_ENV   | Environment mode          |

---

# Assumptions

1. MongoDB Atlas or local MongoDB is configured.
2. Roles are limited to `admin` and `employee`.
3. JWT token is stored on the client side.
4. Frontend and backend run on separate ports.
5. Only admins can create or delete tasks.
6. Employees can update only task status.

---

# Error Handling

| Status Code | Meaning               |
| ----------- | --------------------- |
| 200         | Success               |
| 201         | Resource Created      |
| 400         | Bad Request           |
| 401         | Unauthorized          |
| 403         | Forbidden             |
| 404         | Not Found             |
| 500         | Internal Server Error |

---

# Features

* JWT Authentication
* Role-Based Access Control
* Protected Routes
* CRUD Task Management
* User Management
* Dashboard Charts
* Toast Notifications
* Responsive UI

---

# Conclusion

This project demonstrates a complete MERN stack application with authentication, authorization, REST APIs, MongoDB integration, and a responsive React frontend. It is suitable for learning full-stack development and RBAC implementation.
