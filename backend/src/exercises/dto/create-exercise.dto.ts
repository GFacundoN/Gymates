import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateExerciseDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(2)
  muscleGroup: string;

  @IsString()
  @IsOptional()
  description?: string;
}
