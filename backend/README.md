# Gymates Backend API

**Hecha por gymbros, loved by everyone**

Backend API for Gymates MVP - A mobile training app focused on companionship and healthy competition.

## Tech Stack

- **Node.js** with **NestJS**
- **TypeScript**
- **PostgreSQL** database
- **Prisma ORM**
- **JWT Authentication**

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file and edit with your database credentials:

```bash
copy .env.example .env
```

Edit `.env` file:
```
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/gymates?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
```

### 3. Setup Database

Generate Prisma Client:
```bash
npm run prisma:generate
```

Run migrations to create database tables:
```bash
npm run prisma:migrate
```

### 4. (Optional) Seed Initial Exercises

Run the seed script to populate the database with common gym exercises:
```bash
node prisma/seed.js
```

### 5. Run the Server

Development mode (with hot reload):
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /auth/register` - Register new user
  - Body: `{ email, username, password, fullName }`
  
- `POST /auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: `{ user, token }`

### Users (Protected)

- `GET /users/me` - Get current user profile
  - Header: `Authorization: Bearer <token>`

### Exercises (Protected)

- `POST /exercises` - Create exercise
- `GET /exercises` - Get all exercises
- `GET /exercises?muscleGroup=Chest` - Filter by muscle group
- `GET /exercises/:id` - Get single exercise
- `PUT /exercises/:id` - Update exercise
- `DELETE /exercises/:id` - Delete exercise

All exercise endpoints require JWT token in Authorization header.

## Database Schema (Phase 1)

### User
- id (UUID)
- email (unique)
- username (unique)
- password (hashed)
- fullName
- createdAt
- updatedAt

### Exercise
- id (UUID)
- name
- muscleGroup
- description (optional)
- createdAt
- updatedAt

## Development Commands

- `npm run start:dev` - Start development server
- `npm run build` - Build for production
- `npm run start:prod` - Run production build
- `npm run prisma:studio` - Open Prisma Studio (database GUI)
- `npm run prisma:generate` - Regenerate Prisma Client
- `npm run prisma:migrate` - Run database migrations

## Next Steps (Future Phases)

Phase 1 ✅ covers:
- User authentication
- Exercise database
- Basic API structure

Future phases will add:
- Routines (planning)
- Workout sessions (execution)
- Progress tracking
- Friends & social features
- Rankings & competitions
