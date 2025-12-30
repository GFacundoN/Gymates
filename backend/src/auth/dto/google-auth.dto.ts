import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class GoogleAuthDto {
  @IsNotEmpty({ message: 'El ID de Google es requerido' })
  @IsString({ message: 'El ID de Google debe ser un texto' })
  googleId: string;

  @IsNotEmpty({ message: 'El email es requerido' })
  @IsEmail({}, { message: 'Debe ser un email válido' })
  email: string;

  @IsNotEmpty({ message: 'El nombre completo es requerido' })
  @IsString({ message: 'El nombre completo debe ser un texto' })
  fullName: string;

  @IsOptional()
  @IsString({ message: 'La URL de la foto debe ser un texto' })
  profilePicture?: string;
}
