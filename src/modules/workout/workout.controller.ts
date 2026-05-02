import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WorkoutService } from './workout.service';

@ApiTags('workout')
@Controller('workouts')
export class WorkoutController {
  constructor(private readonly workoutService: WorkoutService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new workout plan' })
  @ApiResponse({ status: 201, description: 'Workout created successfully' })
  async createWorkout(
    @Body('userId') userId: string,
    @Body('name') name: string,
    @Body('exercises') exercises: any[],
    @Body('difficulty') difficulty: string = 'medium',
  ) {
    return this.workoutService.createWorkout(
      userId,
      name,
      exercises,
      difficulty,
    );
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all workouts for a user' })
  @ApiResponse({ status: 200, description: 'List of workouts' })
  async getUserWorkouts(@Param('userId') userId: string) {
    return this.workoutService.getUserWorkouts(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get specific workout details' })
  @ApiResponse({ status: 200, description: 'Workout details' })
  async getWorkout(@Param('id') id: string) {
    return this.workoutService.getWorkoutById(id);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update workout status' })
  @ApiResponse({ status: 200, description: 'Workout status updated' })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: 'planned' | 'in-progress' | 'completed',
  ) {
    return this.workoutService.updateWorkoutStatus(id, status);
  }

  @Get('user/:userId/completed')
  @ApiOperation({ summary: 'Get completed workouts' })
  @ApiResponse({ status: 200, description: 'List of completed workouts' })
  async getCompletedWorkouts(@Param('userId') userId: string) {
    return this.workoutService.getCompletedWorkouts(userId);
  }

  @Get('user/:userId/today')
  @ApiOperation({ summary: "Get today's workout" })
  @ApiResponse({ status: 200, description: "Today's workout or null" })
  async getTodaysWorkout(@Param('userId') userId: string) {
    return this.workoutService.getTodaysWorkout(userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a workout' })
  @ApiResponse({ status: 200, description: 'Workout deleted successfully' })
  async deleteWorkout(@Param('id') id: string) {
    await this.workoutService.deleteWorkout(id);
    return { message: 'Workout deleted successfully' };
  }
}
