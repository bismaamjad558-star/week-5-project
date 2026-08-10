# Week 5 - PostgreSQL Relational Database API

A REST API project developed as part of the **Full Stack Development - Week 5 Curriculum**.

This project demonstrates how to integrate **Express.js with PostgreSQL**, create relational database schemas, manage SQL migrations, implement CRUD operations, document APIs using Swagger UI, and deploy the backend API on Vercel.

---

## 🔗 Live Project Links

### 🚀 Live Demo

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/

### 📖 Live Swagger API Documentation

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/api-docs

### 📄 Swagger JSON

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/api-docs.json

### 💻 Public GitHub Repository

https://github.com/bismaamjad558-star/week-5-project

---

# 🎯 Project Objective

The objective of this project is to understand and implement **relational database integration using PostgreSQL** with an Express.js REST API.

The project focuses on:

- PostgreSQL database integration
- Relational database schema
- Database configuration
- SQL migration files
- CRUD operations
- REST API development
- Swagger API documentation
- Environment variables
- Git and GitHub
- Vercel deployment

---

# 🛠️ Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pg
- node-pg-migrate
- Swagger / OpenAPI
- swagger-jsdoc
- Swagger UI
- dotenv
- Git
- GitHub
- Vercel

---

# 📁 Project Structure

```text
Week 5 Project/
│
├── config/
│   ├── db.js
│   └── swagger.js
│
├── controllers/
│   └── userController.js
│
├── migrations/
│   └── 1785830716413_create-users-table.js
│
├── routes/
│   └── userRoutes.js
│
├── seeds/
│   └── ...
│
├── App.js
├── package.json
├── package-lock.json
├── vercel.json
├── .env
├── .gitignore
└── README.md
```

---

# 🗄️ Database Schema

The project uses **PostgreSQL** as the relational database.

A `users` table is created using a SQL migration file.

## Users Table

| Column | Data Type | Description |
|---|---|---|
| id | SERIAL | Primary key |
| name | VARCHAR(100) | User name |
| email | VARCHAR(100) | Unique user email |
| created_at | TIMESTAMP | Record creation time |

## SQL Schema

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 🔌 Database Configuration

The PostgreSQL connection is configured in:

```text
config/db.js
```

The application uses environment variables for database configuration.

### `.env` Configuration

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=week5_db
```

> **Important:** These values are for local development/documentation. Never expose a real production database password publicly.

---

# 📝 SQL Migration Files

Database migrations are managed using **node-pg-migrate**.

Migration files are stored inside:

```text
migrations/
```

The project contains a migration for creating the `users` table.

## Create a Migration

```bash
npm run migrate:create create_users_table
```

## Run Migration

```bash
npm run migrate:up
```

## Roll Back Migration

```bash
npm run migrate:down
```

---

# 📦 Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/bismaamjad558-star/week-5-project.git
```

## 2. Navigate to the Project

```bash
cd week-5-project
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Configure PostgreSQL

Make sure PostgreSQL is installed and running.

Create a database named:

```text
week5_db
```

## 5. Create `.env`

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=week5_db
```

## 6. Run Database Migration

```bash
npm run migrate:up
```

## 7. Start the Development Server

```bash
npm run dev
```

The API will run locally at:

```text
http://localhost:3000
```

---

# 📡 API Endpoints

## Get All Users

```http
GET /api/users
```

Local URL:

```text
http://localhost:3000/api/users
```

---

## Create User

```http
POST /api/users
```

Example request body:

```json
{
  "name": "Bisma",
  "email": "bisma@example.com"
}
```

---

## Update User

```http
PUT /api/users/:id
```

Example:

```text
PUT /api/users/1
```

Request body:

```json
{
  "name": "Bisma Amjad",
  "email": "bisma@example.com"
}
```

---

## Delete User

```http
DELETE /api/users/:id
```

Example:

```text
DELETE /api/users/1
```

---

# 📖 Swagger API Documentation

This project provides interactive API documentation using Swagger UI.

### Live Swagger UI

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/api-docs

Swagger UI allows users to view and test the available API endpoints directly from the browser.

### Swagger JSON

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/api-docs.json

---

# 🧪 API Testing

The API can be tested using:

- Swagger UI
- Postman
- Thunder Client

Swagger UI provides an interactive interface for testing the API endpoints.

---

# ☁️ Deployment

The backend API is deployed on **Vercel**.

### Live Demo

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/

### Live Swagger Documentation

https://week-5-project-4t50tpjz4-bismaamjad558-stars-projects.vercel.app/api-docs

---

# 🔐 Environment Variables

The following environment variables are required for local development:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=week5_db
```

For security, the `.env` file should be added to `.gitignore`:

```text
.env
node_modules/
```

---

# 📚 Learning Outcomes

Through this project, I learned how to:

- Understand relational database schemas
- Create PostgreSQL tables
- Connect Express.js with PostgreSQL
- Configure PostgreSQL database connections
- Use the `pg` package
- Create SQL migration files
- Run and roll back database migrations
- Build RESTful CRUD APIs
- Organize routes and controllers
- Use environment variables
- Create API documentation using Swagger
- Deploy an Express.js API to Vercel
- Manage source code using Git and GitHub

---

# ✅ Week 5 Deliverables

- [x] PostgreSQL database integration
- [x] Relational database schema
- [x] PostgreSQL users table
- [x] Database configuration
- [x] SQL migration files
- [x] CRUD API
- [x] Swagger API documentation
- [x] Live Swagger API Documentation Link
- [x] Live Demo URL
- [x] Public GitHub Repository URL
- [x] Detailed README
- [x] Setup commands
- [x] Project structure documentation

---

# 👩‍💻 Author

**Bisma Amjad**

Full Stack Development Student

### GitHub

https://github.com/bismaamjad558-star

---

# 📌 Project Status

**Completed ✅**

**Week 5 - PostgreSQL Relational Database Integration**
