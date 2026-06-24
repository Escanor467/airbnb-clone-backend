# Airbnb Clone (MERN Stack)

A capstone project built with MongoDB, Express, React, and Node.js.

## Project Structure

```
airbnb-clone/
├── backend/     # Node.js + Express + Mongoose API
└── frontend/    # React + Tailwind CSS + React Router
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB connection string
npm run dev
```

The API runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment Variables

Create `backend/.env` from `.env.example`:

| Variable   | Description                          |
|------------|--------------------------------------|
| PORT       | Server port (default: 5000)          |
| MONGO_URI  | MongoDB connection string            |
| JWT_SECRET | Secret key for signing JWT tokens    |

## Auth API

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/api/auth/register`  | Create a new account     |
| POST   | `/api/auth/login`     | Sign in and get a token  |
| GET    | `/api/auth/me`        | Get current user (JWT)   |

### Listings API

| Method | Endpoint              | Description                    |
|--------|-----------------------|--------------------------------|
| GET    | `/api/listings`       | Get all property listings      |
| GET    | `/api/listings/:id`   | Get a single listing           |
| POST   | `/api/listings`       | Create listing (JWT + Multer)  |

Uploaded images are stored locally in `backend/uploads/` and served at `/uploads/...`.

### Bookings API

| Method | Endpoint           | Description                         |
|--------|--------------------|-------------------------------------|
| POST   | `/api/bookings`    | Create a reservation (JWT)          |
| GET    | `/api/bookings/me` | Get current user's bookings (JWT)   |

Listings search supports query params: `city`, `checkIn`, `checkOut`, `guests`.

---

#### Thank you for reviewing my project. I am open to collaboration. 
