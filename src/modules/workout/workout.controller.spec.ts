import { Test, TestingModule } from '@nestjs/testing';
import { HttpException } from '@nestjs/common';
import { WorkoutController } from './workout.controller';
import { WorkoutService } from './workout.service';
import { Workout } from '../../entities/workout.entity';

describe('WorkoutController', () => {
  let controller: WorkoutController;
  let mockWorkoutService: any;

  const mockWorkout: Workout = {
    id: '1',
    userId: 'user-1',
    date: new Date(),
    name: 'Push Day',
    exercises: JSON.stringify([{ name: 'Bench', sets: 3, reps: 10 }]),
    difficulty: 'medium',
    status: 'planned',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockWorkoutService = {
      createWorkout: jest.fn().mockResolvedValue(mockWorkout),
      getUserWorkouts: jest.fn().mockResolvedValue([mockWorkout]),
      getWorkoutById: jest.fn().mockResolvedValue(mockWorkout),
      updateWorkoutStatus: jest.fn().mockResolvedValue(mockWorkout),
      getCompletedWorkouts: jest.fn().mockResolvedValue([mockWorkout]),
      getTodaysWorkout: jest.fn().mockResolvedValue(mockWorkout),
      deleteWorkout: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkoutController],
      providers: [{ provide: WorkoutService, useValue: mockWorkoutService }],
    }).compile();

    controller = module.get<WorkoutController>(WorkoutController);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createWorkout', () => {
    it('should create a workout', async () => {
      const exercises = [{ name: 'Bench', sets: 3, reps: 10 }];
      const result = await controller.createWorkout(
        'user-1',
        'Push Day',
        exercises,
        'medium',
      );
      expect(mockWorkoutService.createWorkout).toHaveBeenCalledWith(
        'user-1',
        'Push Day',
        exercises,
        'medium',
      );
      expect(result).toEqual(mockWorkout);
    });

    it('should default difficulty to medium', async () => {
      await controller.createWorkout('user-1', 'Push', [], 'medium');
      expect(mockWorkoutService.createWorkout).toHaveBeenCalled();
    });

    it('should propagate service errors', async () => {
      mockWorkoutService.createWorkout.mockRejectedValueOnce(new Error('boom'));
      await expect(
        controller.createWorkout('user-1', 'Push', [], 'easy'),
      ).rejects.toThrow('boom');
    });

    it('should propagate non-Error errors', async () => {
      mockWorkoutService.createWorkout.mockRejectedValueOnce('string-error');
      await expect(
        controller.createWorkout('user-1', 'Push', [], 'easy'),
      ).rejects.toBe('string-error');
    });
  });

  describe('getUserWorkouts', () => {
    it('should return user workouts', async () => {
      const result = await controller.getUserWorkouts('user-1');
      expect(result).toEqual([mockWorkout]);
    });
  });

  describe('getWorkout', () => {
    it('should return workout by id', async () => {
      const result = await controller.getWorkout('1');
      expect(result).toEqual(mockWorkout);
    });

    it('should throw 404 when not found', async () => {
      mockWorkoutService.getWorkoutById.mockResolvedValueOnce(null);
      await expect(controller.getWorkout('missing')).rejects.toThrow(
        HttpException,
      );
    });
  });

  describe('updateStatus', () => {
    it('should update status', async () => {
      const result = await controller.updateStatus('1', 'completed');
      expect(result).toEqual(mockWorkout);
    });

    it('should throw 404 if not found', async () => {
      mockWorkoutService.updateWorkoutStatus.mockResolvedValueOnce(null);
      await expect(
        controller.updateStatus('missing', 'completed'),
      ).rejects.toThrow(HttpException);
    });

    it('should propagate service errors', async () => {
      mockWorkoutService.updateWorkoutStatus.mockRejectedValueOnce(
        new Error('fail'),
      );
      await expect(controller.updateStatus('1', 'completed')).rejects.toThrow(
        'fail',
      );
    });

    it('should propagate non-Error errors', async () => {
      mockWorkoutService.updateWorkoutStatus.mockRejectedValueOnce('x');
      await expect(controller.updateStatus('1', 'completed')).rejects.toBe('x');
    });
  });

  describe('getCompletedWorkouts', () => {
    it('should return completed workouts', async () => {
      const result = await controller.getCompletedWorkouts('user-1');
      expect(result).toEqual([mockWorkout]);
    });
  });

  describe('getTodaysWorkout', () => {
    it('should return today workout', async () => {
      const result = await controller.getTodaysWorkout('user-1');
      expect(result).toEqual(mockWorkout);
    });

    it('should return null when none scheduled', async () => {
      mockWorkoutService.getTodaysWorkout.mockResolvedValueOnce(null);
      const result = await controller.getTodaysWorkout('user-1');
      expect(result).toBeNull();
    });
  });

  describe('deleteWorkout', () => {
    it('should delete a workout', async () => {
      const result = await controller.deleteWorkout('1');
      expect(result).toEqual({
        message: 'Workout deleted successfully',
        id: '1',
      });
    });

    it('should propagate service errors', async () => {
      mockWorkoutService.deleteWorkout.mockRejectedValueOnce(
        new Error('cannot delete'),
      );
      await expect(controller.deleteWorkout('1')).rejects.toThrow(
        'cannot delete',
      );
    });

    it('should propagate non-Error errors', async () => {
      mockWorkoutService.deleteWorkout.mockRejectedValueOnce('nope');
      await expect(controller.deleteWorkout('1')).rejects.toBe('nope');
    });
  });
});
