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
    this.logger.log(
      `[CREATE_WORKOUT] Creating workout for user: ${userId}, name: ${name}`,
    );
    const workout = this.workoutRepository.create({
      userId,
      name,
      exercises: JSON.stringify(exercises),
      difficulty,
      date: new Date(),
      status: 'planned',
    });

    const saved = await this.workoutRepository.save(workout);
    this.logger.log(`[CREATE_WORKOUT] Workout created: ${saved.id}`);
    return saved;
  }

  async getUserWorkouts(userId: string): Promise<Workout[]> {
    this.logger.log(
      `[GET_USER_WORKOUTS] Fetching workouts for user: ${userId}`,
    );
    const workouts = await this.workoutRepository.find({
      where: { userId },
      order: { date: 'DESC' },
    });
    this.logger.log(
      `[GET_USER_WORKOUTS] Retrieved ${workouts.length} workouts`,
    );
    return workouts;
  }

  async getWorkoutById(id: string): Promise<Workout | null> {
    this.logger.log(`[GET_WORKOUT_BY_ID] Searching for workout: ${id}`);
    const workout = await this.workoutRepository.findOne({ where: { id } });
    if (!workout) {
      this.logger.warn(`[GET_WORKOUT_BY_ID] Workout not found: ${id}`);
    } else {
      this.logger.log(`[GET_WORKOUT_BY_ID] Workout found: ${workout.id}`);
    }
    return workout;
  }

  async updateWorkoutStatus(
    id: string,
    status: 'planned' | 'in-progress' | 'completed',
  ): Promise<Workout | null> {
    this.logger.log(
      `[UPDATE_WORKOUT_STATUS] Updating workout: ${id}, status: ${status}`,
    );
    const workout = await this.getWorkoutById(id);
    if (!workout) {
      this.logger.warn(`[UPDATE_WORKOUT_STATUS] Workout not found: ${id}`);
      return null;
    }
    await this.workoutRepository.update(id, { status });
    this.logger.log(`[UPDATE_WORKOUT_STATUS] Workout updated: ${id}`);
    return this.getWorkoutById(id);
  }

  async getCompletedWorkouts(userId: string): Promise<Workout[]> {
    this.logger.log(
      `[GET_COMPLETED_WORKOUTS] Fetching completed workouts for user: ${userId}`,
    );
    const workouts = await this.workoutRepository.find({
      where: { userId, status: 'completed' },
      order: { date: 'DESC' },
    });
    this.logger.log(
      `[GET_COMPLETED_WORKOUTS] Retrieved ${workouts.length} completed workouts`,
    );
    return workouts;
  }

  async getTodaysWorkout(userId: string): Promise<Workout | null> {
    this.logger.log(
      `[GET_TODAYS_WORKOUT] Fetching today's workout for user: ${userId}`,
    );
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

    if (workouts.length > 0) {
      this.logger.log(
        `[GET_TODAYS_WORKOUT] Today's workout found: ${workouts[0].id}`,
      );
      return workouts[0];
    }
    this.logger.log(`[GET_TODAYS_WORKOUT] No workout for today`);
    return null;
  }

  async deleteWorkout(id: string): Promise<void> {
    this.logger.log(`[DELETE_WORKOUT] Deleting workout: ${id}`);
    const workout = await this.getWorkoutById(id);
    if (!workout) {
      this.logger.warn(`[DELETE_WORKOUT] Workout not found: ${id}`);
      return;
    }
    await this.workoutRepository.delete(id);
    this.logger.log(`[DELETE_WORKOUT] Workout deleted: ${id}`);
  }
}
