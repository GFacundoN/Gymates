# 💪 Gymates

**Built by gymbros, loved by everyone**

A mobile training app focused on companionship and healthy competition between friends. Track your gym workouts, monitor your progress, and compete with your gym buddies.

## 🎯 Project Vision

Gymates is a real application intended for publication on Google Play Store. It's designed to bring the gym community together through friendly competition and progress tracking.

### Core Concept
- **Routine** = Planning (what you plan to do)
- **Workout** = Execution (what you actually did)
- Workouts can differ from routines - real life happens!

## 🏗️ Architecture

### Backend
- **Framework**: NestJS (Node.js + TypeScript)
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT

### Mobile App
- **Platform**: Android Native
- **Language**: Kotlin
- **UI Framework**: Jetpack Compose
- **Architecture**: MVVM
- **API Client**: Retrofit

## 📦 Project Structure

```
Gymates/
├── backend/           # NestJS REST API
│   ├── src/
│   │   ├── auth/      # Authentication module
│   │   ├── users/     # User management
│   │   ├── exercises/ # Exercise CRUD
│   │   └── prisma/    # Database service
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── README.md
│
└── android/           # Android Kotlin app
    ├── app/src/main/java/com/gymates/app/
    │   ├── data/      # Data layer (models, API, repository)
    │   ├── ui/        # UI layer (screens, viewmodels, theme)
    │   └── navigation/
    └── README.md
```

## 🚀 Phase 1 MVP - COMPLETED ✅

### ✅ Implemented Features

**Backend:**
- User registration & authentication
- JWT-based security
- User CRUD operations
- Exercise database with CRUD
- PostgreSQL with Prisma ORM
- RESTful API endpoints
- Error handling & validation

**Android App:**
- Material Design 3 UI
- Login screen with validation
- Register screen with validation
- Home screen (placeholder)
- MVVM architecture
- State management with StateFlow
- JWT token persistence
- Retrofit API integration
- Navigation with Compose

### ❌ NOT in Phase 1 (Future)
- Friends system
- Rankings & leaderboards
- Social feed
- Exercise GIFs/animations
- Advanced metrics
- Workout routines
- Training sessions
- Progress history

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Android Studio Hedgehog+ (2023.1+)
- JDK 17

### Backend Setup

1. **Navigate to backend:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
copy .env.example .env
```
Edit `.env` with your PostgreSQL credentials.

4. **Setup database:**
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. **Seed initial data (optional):**
```bash
node prisma/seed.js
```

6. **Start server:**
```bash
npm run start:dev
```

Server runs at `http://localhost:3000`

### Android Setup

1. **Open Android Studio**

2. **Open project:**
   - File > Open
   - Select `Gymates/android` folder

3. **Wait for Gradle sync**

4. **Run the app:**
   - Ensure backend is running
   - Click "Run" button
   - Select emulator or device

## 📱 Testing the App

### Test User Flow
1. Launch app → See Login screen
2. Click "Sign Up" → Navigate to Register
3. Fill form and register → Auto-login to Home
4. See Home screen with welcome message
5. Click logout → Return to Login

### Test Backend Directly

**Register:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gymates.com",
    "username": "testuser",
    "password": "password123",
    "fullName": "Test User"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gymates.com",
    "password": "password123"
  }'
```

## 📊 Database Schema (Phase 1)

### User
```
id          UUID (PK)
email       String (unique)
username    String (unique)
password    String (hashed)
fullName    String
createdAt   DateTime
updatedAt   DateTime
```

### Exercise
```
id          UUID (PK)
name        String
muscleGroup String
description String (optional)
createdAt   DateTime
updatedAt   DateTime
```

## 🎨 Design Principles

1. **Clarity over features** - Simple, intuitive UX
2. **No over-engineering** - Build what's needed
3. **Clean code** - Well-commented, maintainable
4. **Scalability** - Easy to add friends/rankings later
5. **Real-world ready** - Production-quality code

## 🔮 Future Roadmap

### Phase 2: Routines & Workouts
- Create weekly routines
- Name training days ("Leg Day", "Push Day")
- Plan exercises per day
- Log actual workouts
- Track max weight per exercise

### Phase 3: Progress Tracking
- Workout history
- Personal records
- Progress charts
- Exercise analytics

### Phase 4: Social Features
- Add friends
- Compare progress by exercise
- Exercise-specific rankings
- Activity feed

### Phase 5: Competition
- Friend leaderboards
- Achievement system
- Challenge friends
- Gym streaks

## 🤝 Development Workflow

### Backend Development
```bash
cd backend
npm run start:dev    # Development with hot reload
npm run build        # Build for production
npm run start:prod   # Run production build
npm run prisma:studio # Open database GUI
```

### Android Development
- Use Android Studio for development
- Hot reload with Compose
- Logcat for debugging
- Layout Inspector for UI debugging

## 🐛 Common Issues & Solutions

### Backend won't start
- Check PostgreSQL is running
- Verify `.env` database URL
- Run `npm run prisma:generate`

### Android can't connect to backend
- Ensure backend is running
- Use `10.0.2.2` for emulator
- Use local IP for physical device
- Check `RetrofitClient.kt` BASE_URL

### Gradle sync fails
- Check internet connection
- Update Android Studio
- Invalidate caches & restart

## 📚 Tech Documentation

- [NestJS Docs](https://docs.nestjs.com/)
- [Prisma Docs](https://www.prisma.io/docs)
- [Jetpack Compose](https://developer.android.com/jetpack/compose)
- [Kotlin](https://kotlinlang.org/docs/home.html)
- [Material Design 3](https://m3.material.io/)

## 🎯 Success Metrics (Future)

- User engagement (workouts logged/week)
- Feature adoption (routines created)
- Social interaction (friends added)
- Retention (daily/weekly active users)
- App Store rating

## 📄 License

This is a real production project. License TBD.

## 👨‍💻 Development Status

**Current Phase**: Phase 1 MVP ✅ COMPLETE
**Next Phase**: Routines & Workouts (TBD)

---

**Built by gymbros, for gymbros, loved by everyone 💪**
