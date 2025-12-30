import { Injectable, UnauthorizedException, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UsersService } from '../users/users.service';
import { EmailService } from '../email/email.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private emailService: EmailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUserByEmail = await this.usersService.findByEmail(registerDto.email);
    if (existingUserByEmail) {
      throw new ConflictException('Este email ya está registrado');
    }

    const existingUserByUsername = await this.usersService.findByUsername(registerDto.username);
    if (existingUserByUsername) {
      throw new ConflictException('Este nombre de usuario ya está en uso');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    // Generar token de verificación de email (6 dígitos)
    const verificationToken = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // Expira en 24 horas

    await this.usersService.setEmailVerificationToken(user.id, verificationToken, expiresAt);

    // Enviar email de verificación (async, no bloqueante)
    this.emailService.sendVerificationEmail(user.email, verificationToken, user.username).catch(err => 
      console.error('Error enviando email de verificación:', err)
    );

    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
        emailVerified: false,
      },
      token,
      message: 'Cuenta creada. Revisa tu email para verificar tu cuenta.',
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);
    
    if (!user) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    if (!user.password) {
      throw new BadRequestException('Esta cuenta fue creada con Google. Usa el botón "Continuar con Google" para iniciar sesión.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email o contraseña incorrectos');
    }

    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
        profilePicture: user.profilePicture,
      },
      token,
    };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmail(forgotPasswordDto.email);
    
    if (!user) {
      // Por seguridad, no revelamos si el email existe o no
      return { message: 'Si el email existe, recibirás un correo con instrucciones' };
    }

    if (user.googleId && !user.password) {
      throw new BadRequestException('Esta cuenta fue creada con Google. No tiene contraseña para restablecer.');
    }

    // Generar token aleatorio de 6 dígitos
    const resetToken = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // Expira en 1 hora

    await this.usersService.setResetPasswordToken(user.id, resetToken, expiresAt);
    await this.emailService.sendPasswordResetEmail(user.email, resetToken, user.username);

    return { message: 'Si el email existe, recibirás un correo con instrucciones' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.usersService.findByResetToken(resetPasswordDto.token);
    
    if (!user) {
      throw new BadRequestException('Código inválido o expirado. Solicita uno nuevo.');
    }

    if (!user.password && user.googleId) {
      throw new BadRequestException('Esta cuenta fue creada con Google. No se puede establecer contraseña.');
    }

    const hashedPassword = await bcrypt.hash(resetPasswordDto.newPassword, 10);
    await this.usersService.updatePassword(user.id, hashedPassword);

    return { message: 'Contraseña actualizada exitosamente' };
  }

  async googleAuth(googleAuthDto: GoogleAuthDto) {
    // Buscar usuario existente por googleId
    let user = await this.usersService.findByGoogleId(googleAuthDto.googleId);

    if (user) {
      // Usuario existente con Google - actualizar foto de perfil si cambió
      if (googleAuthDto.profilePicture && user.profilePicture !== googleAuthDto.profilePicture) {
        await this.usersService.updateProfile(user.id, { profilePicture: googleAuthDto.profilePicture });
        user.profilePicture = googleAuthDto.profilePicture;
      }

      const token = this.generateToken(user.id, user.email);
      return {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          fullName: user.fullName,
          profilePicture: user.profilePicture,
        },
        token,
      };
    }

    // Verificar si existe usuario con el mismo email (pero sin Google)
    const existingUser = await this.usersService.findByEmail(googleAuthDto.email);
    if (existingUser) {
      // Si el usuario tiene contraseña, vincular cuenta de Google
      if (existingUser.password) {
        // Vincular Google ID a la cuenta existente
        await this.usersService.linkGoogleAccount(
          existingUser.id,
          googleAuthDto.googleId,
          googleAuthDto.profilePicture
        );

        const token = this.generateToken(existingUser.id, existingUser.email);
        return {
          user: {
            id: existingUser.id,
            email: existingUser.email,
            username: existingUser.username,
            fullName: existingUser.fullName,
            profilePicture: googleAuthDto.profilePicture || existingUser.profilePicture,
          },
          token,
          linked: true, // Indica que la cuenta fue vinculada
        };
      }
    }

    // Crear nuevo usuario con Google
    const username = this.generateUsernameFromEmail(googleAuthDto.email);
    
    user = await this.usersService.create({
      email: googleAuthDto.email,
      username: await this.ensureUniqueUsername(username),
      fullName: googleAuthDto.fullName,
      googleId: googleAuthDto.googleId,
      profilePicture: googleAuthDto.profilePicture,
    });

    // Enviar email de bienvenida
    this.emailService.sendWelcomeEmail(user.email, user.username).catch(err => 
      console.error('Error enviando email de bienvenida:', err)
    );

    const token = this.generateToken(user.id, user.email);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        fullName: user.fullName,
        profilePicture: user.profilePicture,
      },
      token,
    };
  }

  private generateToken(userId: string, email: string): string {
    const payload = { sub: userId, email };
    return this.jwtService.sign(payload);
  }

  private generateUsernameFromEmail(email: string): string {
    return email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '_');
  }

  private async ensureUniqueUsername(baseUsername: string): Promise<string> {
    let username = baseUsername;
    let counter = 1;
    
    while (await this.usersService.findByUsername(username)) {
      username = `${baseUsername}${counter}`;
      counter++;
    }
    
    return username;
  }

  async verifyEmail(token: string) {
    const user = await this.usersService.findByVerificationToken(token);
    
    if (!user) {
      throw new BadRequestException('Código de verificación inválido o expirado');
    }

    await this.usersService.verifyEmail(user.id);

    // Enviar email de bienvenida después de verificar
    this.emailService.sendWelcomeEmail(user.email, user.username).catch(err => 
      console.error('Error enviando email de bienvenida:', err)
    );

    return { message: 'Email verificado exitosamente' };
  }

  async resendVerificationEmail(email: string) {
    const user = await this.usersService.findByEmail(email);
    
    if (!user) {
      return { message: 'Si el email existe, recibirás un correo de verificación' };
    }

    if (user.emailVerified) {
      throw new BadRequestException('Este email ya está verificado');
    }

    // Generar nuevo token de verificación
    const verificationToken = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    await this.usersService.setEmailVerificationToken(user.id, verificationToken, expiresAt);
    await this.emailService.sendVerificationEmail(user.email, verificationToken, user.username);

    return { message: 'Si el email existe, recibirás un correo de verificación' };
  }
}
