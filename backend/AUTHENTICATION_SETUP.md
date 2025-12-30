# 🔐 Configuración de Autenticación Completa - Gymates

Guía paso a paso para configurar el sistema de autenticación con OAuth Google y recuperación de contraseña.

## 📦 Instalación de Dependencias

```bash
cd backend
npm install
```

Esto instalará las nuevas dependencias:
- `nodemailer` - Para envío de emails
- `passport-google-oauth20` - Para OAuth de Google
- `@types/nodemailer` - Tipos TypeScript
- `@types/passport-google-oauth20` - Tipos TypeScript

## 🗄️ Actualizar Base de Datos

### 1. Generar cliente de Prisma

```bash
npm run prisma:generate
```

### 2. Crear y aplicar migración

```bash
npm run prisma:migrate
```

Cuando te pregunte el nombre de la migración, usa: `add_oauth_and_password_reset`

Esto agregará los siguientes campos a la tabla `users`:
- `googleId` - ID único de Google (para OAuth)
- `profilePicture` - URL de foto de perfil
- `resetPasswordToken` - Token para reset de contraseña
- `resetPasswordExpires` - Fecha de expiración del token
- `password` - Ahora es opcional (puede ser null para usuarios de Google)

## ⚙️ Configurar Variables de Entorno

Edita tu archivo `.env` y agrega las siguientes variables:

```env
# Email configuration (SMTP) - Usa Gmail como ejemplo
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="tu-email@gmail.com"
EMAIL_PASSWORD="tu-app-password-de-gmail"
EMAIL_FROM="Gymates <noreply@gymates.com>"
FRONTEND_URL="http://localhost:8080"

# Google OAuth (configurar después)
GOOGLE_CLIENT_ID="tu-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="tu-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:3000/auth/google/callback"
```

### 📧 Configurar Gmail para SMTP

Si usas Gmail para enviar emails:

1. **Habilitar verificación en 2 pasos** en tu cuenta de Google
2. **Generar contraseña de aplicación**:
   - Ve a https://myaccount.google.com/security
   - Click en "Verificación en 2 pasos"
   - Scroll hasta "Contraseñas de aplicaciones"
   - Selecciona "Correo" y "Otro"
   - Nombra como "Gymates Backend"
   - Copia la contraseña generada (16 caracteres)
   - Pégala en `EMAIL_PASSWORD` en tu `.env`

**Nota:** También puedes usar otros servicios SMTP:
- **SendGrid**: Gratis hasta 100 emails/día
- **Mailgun**: Gratis hasta 5,000 emails/mes
- **AWS SES**: Muy económico

## 🚀 Endpoints Implementados

### Autenticación Básica

#### `POST /auth/register`
Registro con email y contraseña.

**Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "Password123!",
  "fullName": "Juan Pérez"
}
```

**Validaciones:**
- Email válido
- Username: 3-20 caracteres, solo letras, números y guiones bajos
- Password: mínimo 8 caracteres, debe contener mayúsculas, minúsculas y números
- FullName: 2-50 caracteres

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username",
    "fullName": "Juan Pérez"
  },
  "token": "jwt-token"
}
```

#### `POST /auth/login`
Login con email y contraseña.

**Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Response:** Igual que register

---

### Recuperación de Contraseña

#### `POST /auth/forgot-password`
Solicitar token de recuperación (se envía por email).

**Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Si el email existe, recibirás un correo con instrucciones"
}
```

**Email enviado:** Contiene token de 6 dígitos válido por 1 hora

#### `POST /auth/reset-password`
Restablecer contraseña con token.

**Body:**
```json
{
  "token": "123456",
  "newPassword": "NewPassword123!"
}
```

**Response:**
```json
{
  "message": "Contraseña actualizada exitosamente"
}
```

---

### OAuth Google

#### `POST /auth/google`
Login o registro con Google.

**Body:**
```json
{
  "googleId": "google-user-id",
  "email": "user@gmail.com",
  "fullName": "Juan Pérez",
  "profilePicture": "https://lh3.googleusercontent.com/..."
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@gmail.com",
    "username": "user",
    "fullName": "Juan Pérez",
    "profilePicture": "https://..."
  },
  "token": "jwt-token"
}
```

**Comportamiento:**
- Si el usuario ya existe con ese `googleId` → login
- Si el usuario es nuevo → registro automático con username generado del email
- Si ya existe un usuario con ese email (pero sin Google) → error (debe usar email/password)

---

## 🧪 Probar con cURL

### Register
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gymates.com",
    "username": "testuser",
    "password": "Password123!",
    "fullName": "Test User"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gymates.com",
    "password": "Password123!"
  }'
```

### Forgot Password
```bash
curl -X POST http://localhost:3000/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@gymates.com"
  }'
```

Revisa tu email para el token.

### Reset Password
```bash
curl -X POST http://localhost:3000/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "token": "123456",
    "newPassword": "NewPassword123!"
  }'
```

---

## 🎨 Mensajes de Error en Español

Todos los mensajes de validación están en español:
- "El email es requerido"
- "La contraseña debe tener al menos 8 caracteres"
- "La contraseña debe contener mayúsculas, minúsculas y números"
- "Credenciales inválidas"
- "Token inválido o expirado"
- etc.

---

## 📧 Emails Automáticos

El sistema envía emails automáticamente en estos casos:

1. **Email de Bienvenida** - Al registrarse (email/password o Google)
2. **Email de Recuperación** - Al solicitar forgot-password

Los emails tienen:
- ✅ Diseño HTML responsive
- ✅ Versión texto plano (fallback)
- ✅ Colores de marca Gymates
- ✅ Instrucciones claras

---

## ⚠️ Importante

### Seguridad
- Los tokens de reset expiran en 1 hora
- Las contraseñas se hashean con bcrypt (10 rounds)
- Los mensajes de error no revelan si un email existe (forgot-password)
- Los JWT expiran en 7 días por defecto

### Producción
- **CAMBIAR `JWT_SECRET`** en producción
- Usar HTTPS en producción
- Considerar rate limiting en endpoints de auth
- Usar servicio SMTP profesional (no Gmail personal)

---

## 🔜 Próximos Pasos

1. ✅ Backend OAuth implementado
2. ⏳ Configurar Google Cloud Console (instrucciones separadas)
3. ⏳ Implementar Google Sign-In en Android
4. ⏳ Mejorar UI de Android con validaciones
5. ⏳ Agregar pantalla "Olvidé mi contraseña" en Android

---

**¿Listo para continuar?** Una vez que instales las dependencias y apliques las migraciones, el backend estará funcionando.
