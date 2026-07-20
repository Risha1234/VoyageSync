# VoyageSync — Backend API

> Production-ready Node.js / Express.js / PostgreSQL / Prisma backend for VoyageSync.

---

## Tech Stack

| Layer            | Technology                              |
|------------------|-----------------------------------------|
| Runtime          | Node.js                                 |
| Framework        | Express.js 4                            |
| ORM              | Prisma 5 (PostgreSQL datasource)        |
| Authentication   | JWT (access token) + HttpOnly cookie (refresh token) |
| Password hashing | bcrypt (12 salt rounds)                 |
| Security         | Helmet · CORS · Rate Limiting           |
| Logging          | Morgan                                  |
| Validation       | express-validator                       |

---

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── env.js              ← Environment validation & typed config
│   │   └── db.js               ← Prisma singleton + connect/disconnect
│   ├── controllers/
│   │   └── authController.js   ← HTTP handler layer
│   ├── services/
│   │   ├── authService.js      ← Business logic (register, login, etc.)
│   │   └── tokenService.js     ← JWT generation, verification, cookies
│   ├── routes/
│   │   └── authRoutes.js       ← Route → middleware → controller wiring
│   ├── middleware/
│   │   ├── authMiddleware.js   ← JWT protect guard
│   │   ├── errorMiddleware.js  ← Centralized error handler
│   │   └── validationMiddleware.js ← express-validator gate
│   ├── prisma/
│   │   └── schema.prisma       ← Database schema (User model)
│   ├── utils/
│   │   ├── errors.js           ← AppError class
│   │   ├── asyncHandler.js     ← Async try/catch wrapper
│   │   └── response.js         ← Standard JSON response helpers
│   ├── validators/
│   │   └── authValidator.js    ← Validation rule arrays
│   ├── app.js                  ← Express app configuration
│   └── server.js               ← HTTP server entry point
├── .env
└── package.json
```

---

## Setup & Running

### 1. Configure your `.env`

Open `backend/.env` and set your real PostgreSQL credentials:

```env
DATABASE_URL="postgresql://<user>:<password>@localhost:5432/voyagesync?schema=public"
```

> Replace `<user>` and `<password>` with your local PostgreSQL credentials (default: `postgres` / `postgres`).

---

### 2. Create the Database

Connect to PostgreSQL and create the database:

```sql
CREATE DATABASE voyagesync;
```

Or using `psql`:

```bash
psql -U postgres -c "CREATE DATABASE voyagesync;"
```

---

### 3. Run Prisma Migration

This command creates all tables defined in `schema.prisma` inside your `voyagesync` database.

```bash
cd backend
npx prisma migrate dev --name init
```

> **What this does:**
> - Creates a `prisma/migrations/` folder with a timestamped SQL file
> - Runs the SQL against your database
> - Regenerates the Prisma Client automatically

---

### 4. Generate Prisma Client (if needed separately)

If you skip migration or pull an existing schema:

```bash
npx prisma generate
```

---

### 5. Start the Development Server

```bash
npm run dev
```

The server will start at `http://localhost:5001`.

### 6. Start the Production Server

```bash
npm start
```

---

### 7. View Database in Prisma Studio (optional)

```bash
npm run db:studio
```

Opens a visual database browser at `http://localhost:5555`.

---

## API Endpoints

| Method | Endpoint                    | Auth Required | Description                          |
|--------|-----------------------------|:-------------:|--------------------------------------|
| POST   | `/api/auth/register`        | ❌             | Create a new user account            |
| POST   | `/api/auth/login`           | ❌             | Login and receive tokens             |
| POST   | `/api/auth/logout`          | ❌             | Clear refresh token cookie           |
| POST   | `/api/auth/refresh`         | ❌ (cookie)    | Rotate tokens using refresh cookie   |
| GET    | `/api/auth/me`              | ✅ Bearer      | Get current authenticated user       |
| POST   | `/api/auth/forgot-password` | ❌             | (Stub) Trigger password reset email  |
| GET    | `/api/auth/google`          | ❌             | (Placeholder) Google OAuth           |
| GET    | `/api/health`               | ❌             | Health check                         |

---

## Postman / REST Client Sample Requests

### Health Check

```
GET http://localhost:5001/api/health
```

**Expected Response `200`:**
```json
{
  "success": true,
  "message": "VoyageSync API is running.",
  "environment": "development",
  "timestamp": "2026-07-19T12:00:00.000Z"
}
```

---

### Register

```
POST http://localhost:5001/api/auth/register
Content-Type: application/json

{
  "name": "Avery Brooks",
  "email": "avery@example.com",
  "password": "Secret123"
}
```

**Expected Response `201`:**
```json
{
  "success": true,
  "message": "Account created successfully.",
  "data": {
    "user": {
      "id": "uuid-here",
      "name": "Avery Brooks",
      "email": "avery@example.com",
      "profilePicture": null,
      "provider": "local",
      "travelPreferences": {},
      "savedDestinations": [],
      "language": "en",
      "darkMode": false,
      "createdAt": "...",
      "updatedAt": "..."
    },
    "accessToken": "<jwt-access-token>"
  }
}
```

> ⚠️ The **refresh token** is set automatically as an `HttpOnly` cookie named `voyagesync_refresh_token`. In Postman, enable **"Automatically follow redirects"** and **"Send cookies"** to see it.

---

### Login

```
POST http://localhost:5001/api/auth/login
Content-Type: application/json

{
  "email": "avery@example.com",
  "password": "Secret123"
}
```

**Expected Response `200`:**
```json
{
  "success": true,
  "message": "Logged in successfully.",
  "data": {
    "user": { ... },
    "accessToken": "<jwt-access-token>"
  }
}
```

---

### Get Current User (Protected)

```
GET http://localhost:5001/api/auth/me
Authorization: Bearer <jwt-access-token>
```

**Expected Response `200`:**
```json
{
  "success": true,
  "message": "User profile fetched successfully.",
  "data": {
    "user": { ... }
  }
}
```

---

### Refresh Token

```
POST http://localhost:5001/api/auth/refresh
```

> Cookie `voyagesync_refresh_token` must be present (set automatically by login/register).

**Expected Response `200`:**
```json
{
  "success": true,
  "message": "Token refreshed successfully.",
  "data": {
    "accessToken": "<new-jwt-access-token>"
  }
}
```

---

### Logout

```
POST http://localhost:5001/api/auth/logout
```

**Expected Response `200`:**
```json
{
  "success": true,
  "message": "Logged out successfully."
}
```

> The `voyagesync_refresh_token` cookie is cleared on the server.

---

### Validation Error Example

```
POST http://localhost:5001/api/auth/register
Content-Type: application/json

{
  "name": "A",
  "email": "not-an-email",
  "password": "weak"
}
```

**Expected Response `422`:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "name", "message": "Name must be between 2 and 80 characters." },
    { "field": "email", "message": "Must be a valid email address." },
    { "field": "password", "message": "Password must be at least 8 characters long." }
  ]
}
```

---

## Security Highlights

- **Helmet** sets 11 security-related HTTP headers automatically
- **Rate limiting**: 100 req/15min globally, 20 req/15min on `/api/auth`
- **bcrypt** with 12 salt rounds for password hashing
- **Refresh token** stored in `HttpOnly; SameSite=Strict` cookie — inaccessible to JavaScript
- **Access token** is short-lived (15 minutes) — exposed in memory only
- **Generic auth error messages** — prevent user enumeration on login
- **JSON body size limit** of 10kb to mitigate payload attacks
