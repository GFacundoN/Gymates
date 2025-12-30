import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  async sendPasswordResetEmail(email: string, token: string, username: string): Promise<void> {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
    
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Gymates - Recuperación de contraseña',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1976D2 0%, #1565C0 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 15px 30px; background: #1976D2; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            .token { background: #fff; padding: 15px; border-left: 4px solid #1976D2; margin: 20px 0; font-family: monospace; word-break: break-all; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💪 Gymates</h1>
              <p>Hecha por gymbros, loved by everyone</p>
            </div>
            <div class="content">
              <h2>Hola, ${username}!</h2>
              <p>Recibimos una solicitud para restablecer tu contraseña. Si no fuiste tú, ignora este correo.</p>
              <p>Para restablecer tu contraseña, haz clic en el siguiente botón:</p>
              <div style="text-align: center;">
                <a href="${resetUrl}" class="button">Restablecer Contraseña</a>
              </div>
              <p>O copia y pega este código en la aplicación:</p>
              <div class="token">${token}</div>
              <p><strong>⏰ Este enlace expira en 1 hora.</strong></p>
              <p>Si no solicitaste este cambio, tu cuenta está segura y puedes ignorar este correo.</p>
            </div>
            <div class="footer">
              <p>Este es un correo automático, por favor no respondas a este mensaje.</p>
              <p>&copy; ${new Date().getFullYear()} Gymates. Todos los derechos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Hola ${username},
        
        Recibimos una solicitud para restablecer tu contraseña en Gymates.
        
        Usa este código para restablecer tu contraseña: ${token}
        
        O visita este enlace: ${resetUrl}
        
        Este código expira en 1 hora.
        
        Si no solicitaste este cambio, ignora este correo.
        
        - Equipo Gymates
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✉️ Email de recuperación enviado a ${email}`);
    } catch (error) {
      console.error('❌ Error enviando email:', error);
      throw new Error('No se pudo enviar el email de recuperación');
    }
  }

  async sendWelcomeEmail(email: string, username: string): Promise<void> {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: '💪 Bienvenido a Gymates!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1976D2 0%, #1565C0 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .features { background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💪 Bienvenido a Gymates!</h1>
              <p>Hecha por gymbros, loved by everyone</p>
            </div>
            <div class="content">
              <h2>Hola, ${username}!</h2>
              <p>Gracias por unirte a Gymates. Estamos emocionados de tenerte en nuestra comunidad de gymbros.</p>
              <div class="features">
                <h3>🎯 Qué puedes hacer:</h3>
                <ul>
                  <li><strong>Crea tus rutinas</strong> - Planifica tus entrenamientos semanales</li>
                  <li><strong>Registra tus workouts</strong> - Lleva un seguimiento de tu progreso</li>
                  <li><strong>Compite sanamente</strong> - Pronto podrás compararte con amigos</li>
                </ul>
              </div>
              <p>Comienza ahora y lleva tu entrenamiento al siguiente nivel!</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} Gymates. Todos los derechos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✉️ Email de bienvenida enviado a ${email}`);
    } catch (error) {
      console.error('❌ Error enviando email de bienvenida:', error);
    }
  }

  async sendVerificationEmail(email: string, token: string, username: string): Promise<void> {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
    
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: '✉️ Verifica tu email - Gymates',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1976D2 0%, #1565C0 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 15px 30px; background: #1976D2; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            .token { background: #fff; padding: 15px; border-left: 4px solid #1976D2; margin: 20px 0; font-family: monospace; word-break: break-all; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>💪 Gymates</h1>
              <p>Hecha por gymbros, loved by everyone</p>
            </div>
            <div class="content">
              <h2>¡Bienvenido, ${username}!</h2>
              <p>Gracias por registrarte en Gymates. Para completar tu registro, necesitamos verificar tu email.</p>
              <p>Haz clic en el siguiente botón para verificar tu cuenta:</p>
              <div style="text-align: center;">
                <a href="${verificationUrl}" class="button">Verificar Email</a>
              </div>
              <p>O copia y pega este código en la aplicación:</p>
              <div class="token">${token}</div>
              <p><strong>⏰ Este enlace expira en 24 horas.</strong></p>
              <p>Si no creaste esta cuenta, puedes ignorar este correo.</p>
            </div>
            <div class="footer">
              <p>Este es un correo automático, por favor no respondas a este mensaje.</p>
              <p>&copy; ${new Date().getFullYear()} Gymates. Todos los derechos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Hola ${username},
        
        Gracias por registrarte en Gymates. 
        
        Usa este código para verificar tu email: ${token}
        
        O visita este enlace: ${verificationUrl}
        
        Este código expira en 24 horas.
        
        Si no creaste esta cuenta, ignora este correo.
        
        - Equipo Gymates
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✉️ Email de verificación enviado a ${email}`);
    } catch (error) {
      console.error('❌ Error enviando email de verificación:', error);
      throw new Error('No se pudo enviar el email de verificación');
    }
  }
}
