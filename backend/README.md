# GearGuard Backend

Backend API server for GearGuard application with SQLite database and JWT authentication.

## Prerequisites

- Node.js (v16 or higher)
- npm

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update the values (especially `JWT_SECRET` for production).

3. **Run in development mode:**
   ```bash
   npm run dev
   ```

4. **Run in production mode:**
   ```bash
   npm start
   ```

The server will start on port 5000 (or the PORT specified in .env).
The SQLite database will be created automatically at `backend/data/app.db`.

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/me` - Get current user (protected)
- **POST** `/api/auth/forgot-password` - Request password reset
- **POST** `/api/auth/logout` - Logout (protected)

### Health Check

- **GET** `/health` - Check if API is running

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Password Requirements

- Minimum 9 characters
- At least 1 lowercase letter
- At least 1 uppercase letter
- At least 1 special character

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite (better-sqlite3)
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcrypt
- **Environment Config:** dotenv
- **CORS:** cors

## Project Structure

```
backend/
├── server.js                    # Main server file
├── package.json                 # Dependencies
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── data/                        # SQLite database files
│   └── app.db                   # Database file (auto-created)
└── src/
    ├── db/
    │   └── database.js          # Database connection & initialization
    ├── routes/
    │   └── auth.routes.js       # Authentication routes
    ├── controllers/
    │   └── auth.controller.js   # Authentication logic
    ├── middleware/
    │   ├── auth.middleware.js   # JWT verification
    │   └── error.middleware.js  # Error handling
    └── utils/
        └── validators.js        # Input validation
```

## Error Messages

The API returns consistent error messages that match frontend expectations:

- **Login with non-existent email:** "Account not exist"
- **Login with wrong password:** "Invalid Password"
- **Registration with existing email:** "Email already exists"
- **Weak password:** Specific validation error messages

## Development

Watch mode with auto-reload:
```bash
npm run dev
```

The server uses nodemon for automatic restart on file changes.
