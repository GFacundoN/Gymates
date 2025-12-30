import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';

@Injectable()
export class ExercisesService {
  constructor(private prisma: PrismaService) {}

  async create(createExerciseDto: CreateExerciseDto) {
    return this.prisma.exercise.create({
      data: createExerciseDto,
    });
  }

  async findAll() {
    return this.prisma.exercise.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findById(id: string) {
    const exercise = await this.prisma.exercise.findUnique({
      where: { id },
    });

    if (!exercise) {
      throw new NotFoundException(`Exercise with ID ${id} not found`);
    }

    return exercise;
  }

  async findByMuscleGroup(muscleGroup: string) {
    return this.prisma.exercise.findMany({
      where: {
        muscleGroup: {
          equals: muscleGroup,
          mode: 'insensitive',
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async update(id: string, updateData: Partial<CreateExerciseDto>) {
    const exercise = await this.findById(id);

    return this.prisma.exercise.update({
      where: { id: exercise.id },
      data: updateData,
    });
  }

  async delete(id: string) {
    const exercise = await this.findById(id);

    return this.prisma.exercise.delete({
      where: { id: exercise.id },
    });
  }
}
