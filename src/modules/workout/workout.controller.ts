import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Logger,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WorkoutService } from './workout.service';

@ApiTags('workout')
@Controller('workouts')
export class WorkoutController {
  private readonly logger = new Logger(WorkoutController.name);

  constructor(private readonly workoutService: WorkoutService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new workout plan' })
  @ApiResponse({ status: 201, description: 'Workout created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async createWorkout(
    @Body('userId') userId: string,
    @Body('name') name: string,
    @Body('exercises') exercises: any[],
    @Body('difficulty') difficulty: string = 'medium',
  ) {
    this.logger.log(
      `[CREATE_WORKOUT] Creating workout for user: ${userId}, name: ${name}`,
    );
    try {
      const workout = await this.workoutService.createWorkout(
        userId,
        name,
        exercises,
        difficulty,
      );
      this.logger.log(`[CREATE_WORKOUT] Workout created: ${workout.id}`);
      return workout;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[CREATE_WORKOUT] Failed: ${errorMessage}`);
      throw error;
    }
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all workouts for a user' })
  @ApiResponse({ status: 200, description: 'List of workouts' })
  async getUserWorkouts(@Param('userId') userId: string) {
    this.logger.log(
      `[GET_USER_WORKOUTS] Fetching workouts for user: ${userId}`,
    );
    const workouts = await this.workoutService.getUserWorkouts(userId);
    this.logger.log(
      `[GET_USER_WORKOUTS] Retrieved ${workouts.length} workouts`,
    );
    return workouts;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get specific workout details' })
  @ApiResponse({ status: 200, description: 'Workout details' })
  @ApiResponse({ status: 404, description: 'Workout not found' })
  async getWorkout(@Param('id') id: string) {
    this.logger.log(`[GET_WORKOUT] Fetching workout: ${id}`);
    const workout = await this.workoutService.getWorkoutById(id);
    if (!workout) {
      this.logger.warn(`[GET_WORKOUT] Workout not found: ${id}`);
      throw new HttpException(
        { error: 'Workout not found', statusCode: HttpStatus.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      );
    }
    this.logger.log(`[GET_WORKOUT] Workout found: ${workout.id}`);
    return workout;
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update workout status' })
  @ApiResponse({ status: 200, description: 'Workout status updated' })
  @ApiResponse({ status: 404, description: 'Workout not found' })
  @ApiResponse({ status: 400, description: 'Invalid status' })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: 'planned' | 'in-progress' | 'completed',
  ) {
    this.logger.log(
      `[UPDATE_STATUS] Updating workout: ${id}, status: ${status}`,
    );
    try {
      const workout = await this.workoutService.updateWorkoutStatus(id, status);
      if (!workout) {
        this.logger.warn(`[UPDATE_STATUS] Workout not found: ${id}`);
        throw new HttpException(
          { error: 'Workout not found', statusCode: HttpStatus.NOT_FOUND },
          HttpStatus.NOT_FOUND,
        );
      }
      this.logger.log(`[UPDATE_STATUS] Workout updated: ${workout.id}`);
      return workout;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[UPDATE_STATUS] Failed: ${errorMessage}`);
      throw error;
    }
  }

  @Get('user/:userId/completed')
  @ApiOperation({ summary: 'Get completed workouts' })
  @ApiResponse({ status: 200, description: 'List of completed workouts' })
  async getCompletedWorkouts(@Param('userId') userId: string) {
    this.logger.log(
      `[GET_COMPLETED] Fetching completed workouts for user: ${userId}`,
    );
    const workouts = await this.workoutService.getCompletedWorkouts(userId);
    this.logger.log(
      `[GET_COMPLETED] Retrieved ${workouts.length} completed workouts`,
    );
    return workouts;
  }

  @Get('user/:userId/today')
  @ApiOperation({ summary: "Get today's workout" })
  @ApiResponse({ status: 200, description: "Today's workout or null" })
  async getTodaysWorkout(@Param('userId') userId: string) {
    this.logger.log(
      `[GET_TODAY_WORKOUT] Fetching today's workout for user: ${userId}`,
    );
    const workout = await this.workoutService.getTodaysWorkout(userId);
    if (workout) {
      this.logger.log(
        `[GET_TODAY_WORKOUT] Today's workout found: ${workout.id}`,
      );
    } else {
      this.logger.log(`[GET_TODAY_WORKOUT] No workout for today`);
    }
    return workout;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a workout' })
  @ApiResponse({ status: 200, description: 'Workout deleted successfully' })
  @ApiResponse({ status: 404, description: 'Workout not found' })
  async deleteWorkout(@Param('id') id: string) {
    this.logger.log(`[DELETE_WORKOUT] Deleting workout: ${id}`);
    try {
      await this.workoutService.deleteWorkout(id);
      this.logger.log(`[DELETE_WORKOUT] Workout deleted: ${id}`);
      return { message: 'Workout deleted successfully', id };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`[DELETE_WORKOUT] Failed: ${errorMessage}`);
      throw error;
    }
  }
}
