# 🚀 Gymates Setup Guide

Complete step-by-step guide to get Gymates running locally.

## ⚡ Quick Start (TL;DR)

### Para Emulador Android
```bash
# Backend
cd backend
npm install
copy .env.example .env
# Edit .env with your PostgreSQL credentials
npm run prisma:generate
npm run prisma:migrate
npm run start:dev

# Android (in Android Studio)
# Open android/ folder
# Click Run
```

### 📱 Para Dispositivo Móvil Real (con Google Sign-In)

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - ngrok:**
```bash
ngrok http 3000
# Copia la URL HTTPS que genera (ej: https://abc123.ngrok-free.app)
```

**Android Studio:**
1. Abre `RetrofitClient.kt`
2. Actualiza `BASE_URL = "https://TU-URL-NGROK.ngrok-free.app/"`
3. **Build > Rebuild Project**
4. Conecta tu teléfono por USB (USB Debugging activado)
5. Selecciona tu dispositivo y **Run**

✅ **Todo funcionará:** Login, Registro, Google Sign-In, Password Reset

---

## 🔄 Flujo Completo: PC → ngrok → Dispositivo Móvil

```
┌─────────────┐      ┌──────────┐      ┌─────────────┐      ┌──────────────┐
│  PostgreSQL │ ───→ │ Backend  │ ───→ │    ngrok    │ ───→ │  Tu Teléfono │
│ localhost   │      │ :3000    │      │ HTTPS túnel │      │  Android App │
└─────────────┘      └──────────┘      └─────────────┘      └──────────────┘
```

1. **PostgreSQL** corre en tu PC (localhost)
2. **Backend NestJS** se conecta a PostgreSQL en localhost:3000
3. **ngrok** crea un túnel HTTPS público → localhost:3000
4. **Android App** en tu teléfono llama a la URL de ngrok
5. **Google OAuth** funciona porque ngrok usa HTTPS ✅

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] PostgreSQL 14+ installed and running
- [ ] Android Studio Hedgehog (2023.1+)
- [ ] JDK 17 installed
- [ ] Android SDK API 34

## 🗄️ Database Setup

### Option 1: Local PostgreSQL

1. **Install PostgreSQL**
   - Windows: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
   - During installation, remember your password!

2. **Create Database**
   ```sql
   -- Open psql or pgAdmin
   CREATE DATABASE gymates;
   ```

3. **Note your credentials**
   - Host: `localhost`
   - Port: `5432` (default)
   - User: `postgres` (default)
   - Password: (what you set during install)
   - Database: `gymates`

### Option 2: Docker PostgreSQL

```bash
docker run --name gymates-postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=gymates \
  -p 5432:5432 \
  -d postgres:14
```

## 🔧 Backend Setup (Detailed)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- NestJS framework
- Prisma ORM
- JWT libraries
- bcrypt for password hashing
- All other dependencies

### Step 2: Configure Environment

```bash
copy .env.example .env
```

Edit `.env` file:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/gymates?schema=public"
JWT_SECRET="change-this-to-a-random-secret-key"
JWT_EXPIRES_IN="7d"
PORT=3000
```

**Important**: Replace `YOUR_PASSWORD` with your actual PostgreSQL password!

### Step 3: Generate Prisma Client

```bash
npm run prisma:generate
```

This creates the Prisma Client based on your schema.

### Step 4: Run Database Migrations

```bash
npm run prisma:migrate
```

When prompted, enter a migration name: `init`

This creates the `users` and `exercises` tables.

### Step 5: Seed Initial Data (Optional)

```bash
node prisma/seed.js
```

This populates the database with 28 common gym exercises.

### Step 6: Start the Server

```bash
npm run start:dev
```

You should see:
```
🚀 Gymates Backend running on http://localhost:3000
```

### Step 7: Verify Backend

Open a new terminal:
```bash
curl http://localhost:3000
```

Or visit `http://localhost:3000` in your browser.

## 📱 Android Setup (Detailed)

### Step 1: Open Android Studio

1. Launch Android Studio
2. If you see welcome screen, click "Open"
3. If you have another project open, go to File > Open

### Step 2: Open Project

1. Navigate to `Gymates/android` folder
2. Click "OK"
3. Wait for Gradle sync (may take a few minutes on first run)

### Step 3: Sync Gradle

If Gradle doesn't auto-sync:
1. Click "Sync Now" in the notification bar
2. Or: File > Sync Project with Gradle Files

### Step 4: Setup Emulator

**Create AVD (Android Virtual Device):**
1. Click Device Manager (phone icon in toolbar)
2. Click "Create Device"
3. Select "Pixel 6" or any device
4. Click "Next"
5. Select "API 34" (download if needed)
6. Click "Next" > "Finish"

### Step 5: Verify Backend Connection

The app uses `http://10.0.2.2:3000/` to connect to your local backend.
- `10.0.2.2` is the emulator's way to access `localhost`
- Make sure backend is running!

### Step 6: Run the App

1. Select your emulator from device dropdown
2. Click green "Run" button (play icon)
3. Wait for app to build and launch
4. App should open with Login screen

### Step 7: Test the App

1. Click "Don't have an account? Sign Up"
2. Fill registration form:
   - Email: test@gymates.com
   - Username: testuser
   - Full Name: Test User
   - Password: password123
3. Click "Sign Up"
4. Should navigate to Home screen
5. Click logout icon
6. Should return to Login screen

## 🧪 Verification Checklist

### Backend Health Check

- [ ] Backend starts without errors
- [ ] Can access http://localhost:3000
- [ ] Database connection successful
- [ ] Prisma Client generated
- [ ] Migrations applied

### Android Health Check

- [ ] Gradle sync successful
- [ ] No build errors
- [ ] Emulator launches
- [ ] App installs
- [ ] Login screen displays
- [ ] Can navigate to Register

### End-to-End Test

- [ ] Register new user
- [ ] Automatically logged in
- [ ] See Home screen
- [ ] Logout works
- [ ] Login with same credentials
- [ ] Token persists (close and reopen app)

## 🐛 Troubleshooting

### Backend Issues

**"Cannot connect to PostgreSQL"**
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Check password is correct

**"Port 3000 already in use"**
- Change PORT in `.env` to 3001
- Or stop the other process using port 3000

**"Prisma Client not found"**
```bash
npm run prisma:generate
```

**"Migration failed"**
- Drop and recreate database
- Or: `npx prisma migrate reset` (WARNING: deletes all data)

### Android Issues

**"SDK not found"**
- Open SDK Manager in Android Studio
- Install Android SDK API 34
- Install Build-Tools 34.0.0

**"Cannot resolve symbols"**
- File > Invalidate Caches / Restart
- Rebuild project

**"App crashes on launch"**
- Check Logcat for errors
- Ensure backend is running
- Check network permissions in AndroidManifest.xml

**"Cannot connect to backend"**
- Verify backend is running on port 3000
- Check `BASE_URL` in `RetrofitClient.kt`
- For physical device, use local IP instead of 10.0.2.2

### Physical Device Testing (con ngrok para Google OAuth)

**⚠️ IMPORTANTE:** Para Google Sign-In necesitas ngrok porque Google OAuth requiere HTTPS.

#### Paso 1: Preparar Backend
```bash
cd backend
npm run start:dev
```

Backend debe estar corriendo en `http://localhost:3000`

#### Paso 2: Instalar y configurar ngrok
```bash
# Instalar ngrok (si no lo tienes)
# Descarga desde: https://ngrok.com/download

# Ejecutar ngrok en nueva terminal
ngrok http 3000
```

Verás algo como:
```
Forwarding  https://abc123-def456.ngrok-free.app -> http://localhost:3000
```

**Copia la URL de ngrok** (ejemplo: `https://abc123-def456.ngrok-free.app`)

#### Paso 3: Actualizar BASE_URL en Android
Edit `android/app/src/main/java/com/gymates/app/data/remote/RetrofitClient.kt`:
```kotlin
private const val BASE_URL = "https://tu-url-de-ngrok.ngrok-free.app/"
```

⚠️ **IMPORTANTE:** Incluye el `/` al final de la URL!

Ejemplo:
```kotlin
private const val BASE_URL = "https://digressively-seediest-allen.ngrok-free.dev/"
```

#### Paso 4: Habilitar USB Debugging en tu teléfono
1. Ve a **Ajustes > Acerca del teléfono**
2. Toca **Número de compilación** 7 veces
3. Vuelve a **Ajustes > Sistema > Opciones de desarrollador**
4. Activa **Depuración USB**
5. Conecta teléfono a PC con cable USB
6. Acepta el mensaje "Permitir depuración USB"

#### Paso 5: Rebuild y Run
En Android Studio:
1. **Build > Clean Project**
2. **Build > Rebuild Project**
3. Selecciona tu dispositivo físico en el dropdown
4. Click **Run** (ícono de play verde)

#### Paso 6: Verificar funcionamiento
- App debe abrir en tu teléfono
- Login/Register debe funcionar
- **Google Sign-In debe funcionar** (por ngrok + HTTPS)

### Resumen del flujo completo:

```
1. Backend corriendo → localhost:3000
2. ngrok tunnel → https://tu-url.ngrok-free.app → localhost:3000
3. Android app → llama a ngrok URL
4. Google OAuth → funciona porque ngrok usa HTTPS
```

### Troubleshooting dispositivo físico

**"App no se instala"**
- Verifica que USB Debugging esté activado
- Prueba otro cable USB
- Revisa que el dispositivo aparezca en `adb devices`

**"Cannot connect to backend"**
- Verifica que ngrok esté corriendo
- Verifica que BASE_URL tenga la URL correcta de ngrok
- Revisa que backend esté corriendo en localhost:3000

**"Google Sign-In no funciona"**
- Verifica que uses la URL de ngrok (HTTPS)
- Verifica que WEB_CLIENT_ID sea el correcto en `GoogleSignInHelper.kt`
- La URL de ngrok debe estar en Google Cloud Console

**"ngrok URL cambió"**
- ngrok free genera una nueva URL cada vez que se reinicia
- Actualiza BASE_URL en RetrofitClient.kt
- Rebuild la app

### Alternativa sin ngrok (solo para testing sin Google)

Si NO necesitas Google Sign-In, puedes usar IP local:

```bash
# Encuentra tu IP local
ipconfig  # Windows (busca IPv4)
```

Actualiza RetrofitClient.kt:
```kotlin
private const val BASE_URL = "http://192.168.X.X:3000/"
```

⚠️ Ambos dispositivos (PC y teléfono) deben estar en la misma red WiFi.

## 📊 Database Tools

### Prisma Studio (Database GUI)

```bash
cd backend
npm run prisma:studio
```

Opens at http://localhost:5555
- View all data
- Edit records
- Delete entries
- Great for debugging

### pgAdmin (PostgreSQL GUI)

- Download from [pgadmin.org](https://www.pgadmin.org/)
- Connect with your PostgreSQL credentials
- Browse gymates database
- Run SQL queries

## 🎯 Next Steps

After setup is complete:

1. ✅ Both backend and Android app running
2. ✅ Can register and login
3. ✅ Test all screens working

You're ready for Phase 2 development!

## 💡 Development Tips

- Keep backend terminal open to see logs
- Use Logcat in Android Studio for mobile logs
- Prisma Studio for quick database inspection
- Use Postman/curl to test API directly

## 📚 Resources

- [Backend README](backend/README.md) - API documentation
- [Android README](android/README.md) - App architecture
- [Main README](README.md) - Project overview

---

**Need help?** Check the troubleshooting section or refer to the detailed READMEs.
