import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { User } from '../../entities/user.entity';
import { VapiService } from '../vapi/vapi.service';
import { CreateUserDto, UpdateUserDto } from '../../dtos/user.dto';

describe('UserService', () => {
  let service: UserService;
  let mockUserRepository: any;
  let mockVapiService: any;

  const mockUser: User = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    fitness_level: 'intermediate',
    goals: JSON.stringify(['build_muscle', 'lose_weight']),
    vapiAssistantId: 'assistant-123',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockUserRepository = {
      create: jest.fn().mockReturnValue(mockUser),
      save: jest.fn().mockResolvedValue(mockUser),
      find: jest.fn().mockResolvedValue([mockUser]),
      findOne: jest.fn().mockResolvedValue(mockUser),
      update: jest.fn().mockResolvedValue({ affected: 1 }),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
    };

    mockVapiService = {
      createAssistant: jest.fn().mockResolvedValue({ id: 'assistant-123' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
        {
          provide: VapiService,
          useValue: mockVapiService,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createUser', () => {
    it('should create a user and assign VAPI assistant', async () => {
      const createUserDto: CreateUserDto = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        fitness_level: 'intermediate',
        goals: ['build_muscle', 'lose_weight'],
      };

      const result = await service.createUser(createUserDto);

      expect(mockUserRepository.create).toHaveBeenCalledWith(createUserDto);
      expect(mockVapiService.createAssistant).toHaveBeenCalledWith(
        createUserDto.email,
      );
      expect(mockUserRepository.save).toHaveBeenCalled();
      expect(result).toEqual(mockUser);
    });

    it('should handle VAPI assistant creation failure gracefully', async () => {
      mockVapiService.createAssistant.mockRejectedValueOnce(
        new Error('VAPI error'),
      );

      const createUserDto: CreateUserDto = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        fitness_level: 'intermediate',
        goals: ['build_muscle'],
      };

      const result = await service.createUser(createUserDto);

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.save).toHaveBeenCalled();
    });

    it('should save user with correct data', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '+9876543210',
        fitness_level: 'beginner',
        goals: ['build_muscle'],
      };

      await service.createUser(createUserDto);

      expect(mockUserRepository.save).toHaveBeenCalled();
    });
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const result = await service.getAllUsers();

      expect(mockUserRepository.find).toHaveBeenCalled();
      expect(result).toEqual([mockUser]);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return empty array if no users exist', async () => {
      mockUserRepository.find.mockResolvedValueOnce([]);

      const result = await service.getAllUsers();

      expect(result).toEqual([]);
    });
  });

  describe('getUserById', () => {
    it('should return a user by id', async () => {
      const result = await service.getUserById('1');

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(result).toEqual(mockUser);
    });

    it('should return null if user not found', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce(null);

      const result = await service.getUserById('nonexistent');

      expect(result).toBeNull();
    });
  });

  describe('updateUser', () => {
    it('should update user and return updated data', async () => {
      const updateUserDto: UpdateUserDto = {
        name: 'Jane Doe',
        fitness_level: 'advanced',
      };

      const result = await service.updateUser('1', updateUserDto);

      expect(mockUserRepository.update).toHaveBeenCalledWith(
        '1',
        updateUserDto,
      );
      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1' },
      });
      expect(result).toEqual(mockUser);
    });

    it('should handle partial updates', async () => {
      const updateUserDto: UpdateUserDto = {
        name: 'Updated Name',
      };

      await service.updateUser('1', updateUserDto);

      expect(mockUserRepository.update).toHaveBeenCalledWith(
        '1',
        updateUserDto,
      );
    });
  });

  describe('deleteUser', () => {
    it('should delete a user', async () => {
      await service.deleteUser('1');

      expect(mockUserRepository.delete).toHaveBeenCalledWith('1');
    });

    it('should handle delete operation', async () => {
      mockUserRepository.delete.mockResolvedValueOnce({ affected: 0 });

      await service.deleteUser('nonexistent');

      expect(mockUserRepository.delete).toHaveBeenCalledWith('nonexistent');
    });
  });

  describe('getUserByEmail', () => {
    it('should return a user by email', async () => {
      const result = await service.getUserByEmail('john@example.com');

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email: 'john@example.com' },
      });
      expect(result).toEqual(mockUser);
    });

    it('should return null if user not found by email', async () => {
      mockUserRepository.findOne.mockResolvedValueOnce(null);

      const result = await service.getUserByEmail('nonexistent@example.com');

      expect(result).toBeNull();
    });
  });
});
