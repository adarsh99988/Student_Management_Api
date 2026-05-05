# Student Management API

A RESTful CRUD API built with **Node.js**, **Express**, **MongoDB**, and **Mongoose**.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or a MongoDB Atlas URI

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Create .env file from example
cp .env.example .env
# Edit .env and set your MONGO_URI

# 3. Start the server
npm start

# For development with auto-reload
npm run dev
```

---

## 📁 Project Structure

```
student-api/
├── src/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── studentController.js # Route handlers
│   ├── middleware/
│   │   └── errorMiddleware.js   # 404 + global error handler
│   ├── models/
│   │   └── Student.js           # Mongoose schema
│   ├── routes/
│   │   └── studentRoutes.js     # Express routes
│   ├── app.js                   # Express app setup
│   └── server.js                # Entry point
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 📦 Student Schema

```json
{
  "name":   "String  (required)",
  "marks":  "Number  (required, >= 0)",
  "course": "String  (required)"
}
```

---

## 🔌 API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint              | Description                       |
|--------|-----------------------|-----------------------------------|
| POST   | /students             | Create a new student              |
| GET    | /students             | Get all students                  |
| GET    | /students/topper      | Get student with highest marks ⭐ |
| GET    | /students/:id         | Get a student by ID               |
| PUT    | /students/:id         | Update a student by ID            |
| DELETE | /students/:id         | Delete a student by ID            |

---

## 📋 API Usage Examples

### ✅ Create Student — POST /students

**Request:**
```json
{
  "name": "Adarsh Kumar",
  "marks": 95,
  "course": "Computer Science"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "_id": "653abc123...",
    "name": "Adarsh Kumar",
    "marks": 95,
    "course": "Computer Science",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### ✅ Get All Students — GET /students

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [ { ... }, { ... } ]
}
```

---

### ⭐ Get Topper — GET /students/topper

**Response (200):**
```json
{
  "success": true,
  "message": "Topper retrieved successfully",
  "data": {
    "_id": "653abc123...",
    "name": "Adarsh Kumar",
    "marks": 95,
    "course": "Computer Science"
  }
}
```

---

### ✅ Get Student by ID — GET /students/:id

**Response (200):**
```json
{
  "success": true,
  "data": { "_id": "...", "name": "...", "marks": 90, "course": "..." }
}
```

**Response (404):**
```json
{ "success": false, "message": "Student not found" }
```

---

### ✅ Update Student — PUT /students/:id

**Request:**
```json
{ "name": "Adarsh K", "marks": 98, "course": "Data Science" }
```

**Response (200):**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": { ... }
}
```

---

### ✅ Delete Student — DELETE /students/:id

**Response (200):**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": { ... }
}
```

---

## ⚠️ Validation & Error Responses

| Status | Meaning                     |
|--------|-----------------------------|
| 200    | OK                          |
| 201    | Created                     |
| 400    | Bad Request / Validation Error |
| 404    | Not Found                   |
| 500    | Internal Server Error       |

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Marks must be greater than or equal to 0"
}
```
