# Gymates Android App

**Hecha por gymbros, loved by everyone**

Native Android app for Gymates MVP - A mobile training app focused on companionship and healthy competition.

## Tech Stack

- **Kotlin** - Modern Android development
- **Jetpack Compose** - Declarative UI framework
- **MVVM Architecture** - Clean separation of concerns
- **ViewModel + StateFlow** - State management
- **Navigation Compose** - Type-safe navigation
- **Retrofit** - REST API consumption
- **OkHttp** - HTTP client with interceptors
- **Coroutines** - Async programming

## Prerequisites

- Android Studio Hedgehog or later (2023.1+)
- JDK 17
- Android SDK API 34
- Minimum Android version: API 24 (Android 7.0)

## Project Structure

```
app/src/main/java/com/gymates/app/
├── data/
│   ├── local/         # Local storage (SharedPreferences)
│   ├── model/         # Data models
│   ├── remote/        # API services & Retrofit client
│   └── repository/    # Repository pattern
├── ui/
│   ├── screen/        # Compose screens
│   ├── theme/         # App theming
│   └── viewmodel/     # ViewModels
├── navigation/        # Navigation graph
├── MainActivity.kt
└── GymatesApplication.kt
```

## Setup Instructions

### 1. Open in Android Studio

1. Open Android Studio
2. Select "Open an Existing Project"
3. Navigate to `Gymates/android` folder
4. Click "OK" and wait for Gradle sync

### 2. Configure Backend URL

The app is configured to connect to `http://10.0.2.2:3000/` which is the Android emulator's way to access `localhost` on your development machine.

**For physical device testing:**
- Update `BASE_URL` in `RetrofitClient.kt`
- Use your computer's local IP address (e.g., `http://192.168.1.10:3000/`)

### 3. Run the App

1. Start the backend server first (see backend README)
2. Click the "Run" button in Android Studio
3. Select an emulator or connected device
4. App should launch with the Login screen

## Features Implemented (Phase 1)

### Authentication
- ✅ User registration with validation
- ✅ Email/password login
- ✅ JWT token management
- ✅ Persistent authentication (SharedPreferences)
- ✅ Secure token storage
- ✅ Auto-login on app restart

### UI/UX
- ✅ Material Design 3 theme
- ✅ Dark mode support
- ✅ Responsive layouts
- ✅ Loading states
- ✅ Error handling & display
- ✅ Form validation

### Navigation
- ✅ Type-safe navigation with Navigation Compose
- ✅ Protected routes (Home screen requires auth)
- ✅ Seamless auth flow

## API Integration

### Retrofit Configuration
- Base URL: `http://10.0.2.2:3000/`
- Automatic JWT token injection via Interceptor
- HTTP logging for debugging
- 30-second timeouts

### Endpoints Used
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /users/me` - Get current user (prepared for future use)

## Architecture Decisions

### MVVM Pattern
- **Model**: Data classes in `data/model/`
- **View**: Composable screens in `ui/screen/`
- **ViewModel**: Business logic in `ui/viewmodel/`

### State Management
- Using Kotlin StateFlow for reactive state
- Sealed classes for UI states (Idle, Loading, Success, Error)
- Single source of truth principle

### Repository Pattern
- Abstracts data sources
- Makes testing easier
- Separates API logic from ViewModels

## Building for Production

### Debug Build
```bash
./gradlew assembleDebug
```

### Release Build
```bash
./gradlew assembleRelease
```

### Generate Signed APK
1. Build > Generate Signed Bundle / APK
2. Select APK
3. Create or use existing keystore
4. Follow the wizard

## Testing

### Run on Emulator
1. Create AVD in Device Manager
2. Recommended: Pixel 6 API 34
3. Run the app

### Run on Physical Device
1. Enable Developer Options on device
2. Enable USB Debugging
3. Connect via USB
4. Select device in Android Studio

## Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 3000
- Check `BASE_URL` in `RetrofitClient.kt`
- For physical devices, use local network IP

### Gradle Sync Issues
- File > Invalidate Caches / Restart
- Clean and rebuild project
- Check internet connection for dependencies

### Emulator Issues
- Cold boot emulator
- Wipe data and restart
- Update emulator in SDK Manager

## Future Phases

Phase 1 ✅ covers:
- User authentication
- Login & Register UI
- JWT integration

Future phases will add:
- Exercise browsing
- Workout routine creation
- Training session logging
- Progress tracking
- Friends & social features
- Rankings & leaderboards

## Code Quality

- Follow Kotlin coding conventions
- Use Jetpack Compose best practices
- SOLID principles applied
- Clean Architecture patterns
- No God classes
- Single Responsibility Principle

## Performance Considerations

- Lazy loading with Compose
- Efficient state management
- Network request optimization
- Image loading (for future exercise GIFs)
- Memory leak prevention

## Security

- JWT tokens stored in SharedPreferences (encrypted in production)
- HTTPS for production
- No hardcoded credentials
- Secure API communication
- Input validation on both client and server
