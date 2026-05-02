import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Workout } from '../../entities/workout.entity';

@Injectable()
export class WorkoutService {
  private readonly logger = new Logger(WorkoutService.name);

  constructor(
    @InjectRepository(Workout)
    private workoutRepository: Repository<Workout>,
  ) {}

  async createWorkout(
    userId: string,
    name: string,
    exercises: any[],
    difficulty: string = 'medium',
  ): Promise<Workout> {
    const workout = this.workoutRepository.create({
      userId,
      name,
      exercises: JSON.stringify(exercises),
      difficulty,
      date: new Date(),
      status: 'planned',
    });

    return this.workoutRepository.save(workout);
  }

  async getUserWorkouts(userId: string): Promise<Workout[]> {
    return this.workoutRepository.find({
      where: { userId },
      order: { date: 'DESC' },
    });
  }

  async getWorkoutById(id: string): Promise<Workout | null> {
    return this.workoutRepository.findOne({ where: { id } });
  }

  async updateWorkoutStatus(
    id: string,
    status: 'planned' | 'in-progress' | 'completed',
  ): Promise<Workout | null> {
    await this.workoutRepository.update(id, { status });
    return this.getWorkoutById(id);
  }

  async getCompletedWorkouts(userId: string): Promise<Workout[]> {
    return this.workoutRepository.find({
      where: { userId, status: 'completed' },
      order: { date: 'DESC' },
    });
  }

  async getTodaysWorkout(userId: string): Promise<Workout | null> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const workouts = await this.workoutRepository
      .createQueryBuilder('workout')
      .where('workout.userId = :userId', { userId })
      .andWhere('workout.date >= :today', { today })
      .andWhere('workout.date < :tomorrow', { tomorrow })
      .orderBy('workout.createdAt', 'DESC')
      .getMany();

    return workouts.length > 0 ? workouts[0] : null;
  }

  async deleteWorkout(id: string): Promise<void> {
    await this.workoutRepository.delete(id);
  }
}
