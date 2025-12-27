# GearGuard - Asset Management System

Full-stack asset management system with React frontend and Node.js backend.

## Project Structure

```
Company management tracker/
├── backend/          # Node.js + Express + SQLite API
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── db/
│   │   └── utils/
│   ├── data/         # SQLite database file (auto-created)
│   ├── server.js
│   └── package.json
│
└── frontend/         # React + Vite + TypeScript
    ├── src/
    │   ├── components/
    │   ├── services/
    │   └── lib/
    └── package.json
```

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend will run on **http://localhost:5000**

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on **http://localhost:5173**

## Features

- ✅ User authentication (Register/Login/Logout)
- ✅ JWT-based session management
- ✅ Password hashing with bcrypt
- ✅ SQLite database with automatic initialization
- ✅ Protected routes
- ✅ Real-time dashboard with KPI cards
- ✅ Maintenance request management
- ✅ Search and filtering
- ✅ Modern, clean UI with Tailwind CSS

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/me` - Get current user (protected)
- **POST** `/api/auth/forgot-password` - Request password reset
- **POST** `/api/auth/logout` - Logout (protected)

### Health Check

- **GET** `/health` - Check API status

## Environment Variables

### Backend (.env)
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
DATABASE_PATH=./data/app.db
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000
```

## Password Requirements

- Minimum 9 characters
- At least 1 lowercase letter
- At least 1 uppercase letter
- At least 1 special character

## Technology Stack

### Backend
- Node.js
- Express.js
- SQLite3
- JWT (jsonwebtoken)
- bcrypt
- dotenv
- cors

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Radix UI Components
- Lucide Icons

## Development

### Backend Development
```bash
cd backend
npm run dev  # Runs with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Runs with Vite hot reload
```

### Production Build

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Database

The SQLite database is automatically created at `backend/data/app.db` on first run.

### Users Table Schema
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Protected API routes
- CORS enabled
- Input validation
- SQL injection prevention via parameterized queries

## Error Handling

The API returns consistent error messages:
- **401** - "Account not exist" (login with non-existent email)
- **401** - "Invalid Password" (login with wrong password)
- **409** - "Email already exists" (registration with duplicate email)
- **400** - Validation errors with specific messages

## License

Apache-2.0

## Team

Team Innov 8
