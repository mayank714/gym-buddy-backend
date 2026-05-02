import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkoutService } from './workout.service';
import { Workout } from '../../entities/workout.entity';

describe('WorkoutService', () => {
  let service: WorkoutService;
  let mockWorkoutRepository: any;

  const mockWorkout: Workout = {
    id: '1',
    userId: 'user-1',
    name: 'Chest and Triceps',
    exercises: JSON.stringify([{ name: 'Pushups', reps: 10 }]),
    difficulty: 'medium',
    date: new Date(),
    status: 'planned',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockWorkoutRepository = {
      create: jest.fn().mockReturnValue(mockWorkout),
      save: jest.fn().mockResolvedValue(mockWorkout),
      find: jest.fn().mockResolvedValue([mockWorkout]),
      findOne: jest.fn().mockResolvedValue(mockWorkout),
      update: jest.fn().mockResolvedValue({ affected: 1 }),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
      createQueryBuilder: jest.fn().mockReturnValue({
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([mockWorkout]),
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkoutService,
        {
          provide: getRepositoryToken(Workout),
          useValue: mockWorkoutRepository,
        },
      ],
    }).compile();

    service = module.get<WorkoutService>(WorkoutService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createWorkout', () => {
    it('should create a workout with provided details', async () => {
      const exercises = [{ name: 'Pushups', reps: 10 }];

      const result = await service.createWorkout(
        'user-1',
        'Chest and Triceps',
        exercises,
        'medium',
      );

      expect(mockWorkoutRepository.create).toHaveBeenCalledWith({
        userId: 'user-1',
        name: 'Chest and Triceps',
        exercises: JSON.stringify(exercises),
        difficulty: 'medium',
        date: expect.any(Date),
        status: 'planned',
      });
      expect(mockWorkoutRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockWorkout);
    });

    it('should use default difficulty as medium', async () => {
      const exercises: any[] = [{ name: 'Pushups' }];

      await service.createWorkout('user-1', 'Test Workout', exercises);

      const callArgs = mockWorkoutRepository.create.mock.calls[0][0];
      expect(callArgs.difficulty).toBe('medium');
    });

    it('should set status as planned', async () => {
      const exercises: any[] = [];

      await service.createWorkout('user-1', 'Workout', exercises);

      const callArgs = mockWorkoutRepository.create.mock.calls[0][0];
      expect(callArgs.status).toBe('planned');
    });
  });

  describe('getUserWorkouts', () => {
    it('should return all workouts for a user', async () => {
      const result = await service.getUserWorkouts('user-1');

      expect(mockWorkoutRepository.find).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        order: { date: 'DESC' },
      });
      expect(result).toEqual([mockWorkout]);
    });

    it('should return empty array if no workouts', async () => {
      mockWorkoutRepository.find.mockResolvedValueOnce([]);

      const result = await service.getUserWorkouts('user-1');

      expect(result).toEqual([]);
    });

    it('should order workouts by date descending', async () => {
      await service.getUserWorkouts('user-1');

      const callArgs = mockWorkoutRepository.find.mock.calls[0][0];
      expect(callArgs.order).toEqual({ date: 'DESC' });
    });
  });

  describe('getWorkoutById', () => {
    it('should return a workout by id', async () => {
      const result = await service.getWorkoutById('1');

      expect(mockWorkoutRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(result).toEqual(mockWorkout);
    });

    it('should return null if workout not found', async () => {
      mockWorkoutRepository.findOne.mockResolvedValueOnce(null);

      const result = await service.getWorkoutById('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('updateWorkoutStatus', () => {
    it('should update workout status to completed', async () => {
      const result = await service.updateWorkoutStatus('1', 'completed');

      expect(mockWorkoutRepository.update).toHaveBeenCalledWith('1', {
        status: 'completed',
      });
      expect(mockWorkoutRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(result).toEqual(mockWorkout);
    });

    it('should update workout status to in-progress', async () => {
      await service.updateWorkoutStatus('1', 'in-progress');

      expect(mockWorkoutRepository.update).toHaveBeenCalledWith('1', {
        status: 'in-progress',
      });
    });

    it('should update workout status to planned', async () => {
      await service.updateWorkoutStatus('1', 'planned');

      expect(mockWorkoutRepository.update).toHaveBeenCalledWith('1', {
        status: 'planned',
      });
    });
  });

  describe('getCompletedWorkouts', () => {
    it('should return completed workouts for a user', async () => {
      const result = await service.getCompletedWorkouts('user-1');

      expect(mockWorkoutRepository.find).toHaveBeenCalledWith({
        where: { userId: 'user-1', status: 'completed' },
        order: { date: 'DESC' },
      });
      expect(result).toEqual([mockWorkout]);
    });

    it('should return empty array if no completed workouts', async () => {
      mockWorkoutRepository.find.mockResolvedValueOnce([]);

      const result = await service.getCompletedWorkouts('user-1');

      expect(result).toEqual([]);
    });
  });

  describe('getTodaysWorkout', () => {
    it('should return todays workout', async () => {
      const result = await service.getTodaysWorkout('user-1');

      expect(mockWorkoutRepository.createQueryBuilder).toHaveBeenCalledWith(
        'workout',
      );
      expect(result).toEqual(mockWorkout);
    });

    it('should return null if no todays workout', async () => {
      mockWorkoutRepository
        .createQueryBuilder()
        .getMany.mockResolvedValueOnce([]);

      const result = await service.getTodaysWorkout('user-1');

      expect(result).toBeNull();
    });

    it('should use query builder to filter by date', async () => {
      await service.getTodaysWorkout('user-1');

      const queryBuilder = mockWorkoutRepository.createQueryBuilder('workout');
      expect(queryBuilder.where).toHaveBeenCalled();
      expect(queryBuilder.andWhere).toHaveBeenCalled();
    });
  });

  describe('deleteWorkout', () => {
    it('should delete a workout', async () => {
      await service.deleteWorkout('1');

      expect(mockWorkoutRepository.delete).toHaveBeenCalledWith('1');
    });

    it('should handle deletion of non-existent workout', async () => {
      mockWorkoutRepository.delete.mockResolvedValueOnce({ affected: 0 });

      await service.deleteWorkout('nonexistent');

      expect(mockWorkoutRepository.delete).toHaveBeenCalledWith('nonexistent');
    });
  });
});
