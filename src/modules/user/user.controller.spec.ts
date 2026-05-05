import { Test, TestingModule } from '@nestjs/testing';
import { HttpException } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto } from '../../dtos/user.dto';
import { User } from '../../entities/user.entity';

describe('UserController', () => {
  let controller: UserController;
  let mockUserService: any;

  const mockUser: User = {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    fitness_level: 'intermediate',
    goals: JSON.stringify(['build_muscle']),
    vapiAssistantId: 'assistant-123',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    mockUserService = {
      createUser: jest.fn().mockResolvedValue(mockUser),
      getAllUsers: jest.fn().mockResolvedValue([mockUser]),
      getUserById: jest.fn().mockResolvedValue(mockUser),
      updateUser: jest.fn().mockResolvedValue(mockUser),
      deleteUser: jest.fn().mockResolvedValue(undefined),
      getUserByEmail: jest.fn().mockResolvedValue(mockUser),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createUser', () => {
    it('should create and return a user', async () => {
      const createUserDto: CreateUserDto = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        fitness_level: 'intermediate',
        goals: 'build_muscle',
      };

      const result = await controller.createUser(createUserDto);

      expect(mockUserService.createUser).toHaveBeenCalledWith(createUserDto);
      expect(result).toEqual(mockUser);
    });

    it('should call service with correct parameters', async () => {
      const createUserDto: CreateUserDto = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '+9876543210',
        fitness_level: 'beginner',
        goals: 'lose_weight',
      };

      await controller.createUser(createUserDto);

      expect(mockUserService.createUser).toHaveBeenCalledWith(createUserDto);
      expect(mockUserService.createUser).toHaveBeenCalledTimes(1);
    });
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const result = await controller.getAllUsers();

      expect(mockUserService.getAllUsers).toHaveBeenCalled();
      expect(result).toEqual([mockUser]);
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('getUserById', () => {
    it('should return a user by id', async () => {
      const result = await controller.getUserById('1');

      expect(mockUserService.getUserById).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockUser);
    });

    it('should call service with string id', async () => {
      await controller.getUserById('123');

      expect(mockUserService.getUserById).toHaveBeenCalledWith('123');
    });
  });

  describe('updateUser', () => {
    it('should update and return user', async () => {
      const updateUserDto: UpdateUserDto = {
        name: 'Updated Name',
      };

      const result = await controller.updateUser('1', updateUserDto);

      expect(mockUserService.updateUser).toHaveBeenCalledWith(
        '1',
        updateUserDto,
      );
      expect(result).toEqual(mockUser);
    });

    it('should handle multiple field updates', async () => {
      const updateUserDto: UpdateUserDto = {
        name: 'New Name',
        fitness_level: 'advanced',
      };

      await controller.updateUser('1', updateUserDto);

      expect(mockUserService.updateUser).toHaveBeenCalledWith(
        '1',
        updateUserDto,
      );
    });
  });

  describe('deleteUser', () => {
    it('should delete user and return success message', async () => {
      const result = await controller.deleteUser('1');

      expect(mockUserService.deleteUser).toHaveBeenCalledWith('1');
      expect(result).toHaveProperty('message');
      expect(result.message).toBe('User deleted successfully');
    });

    it('should call service delete method', async () => {
      await controller.deleteUser('1');

      expect(mockUserService.deleteUser).toHaveBeenCalledTimes(1);
      expect(mockUserService.deleteUser).toHaveBeenCalledWith('1');
    });
  });

  describe('getUserByEmail', () => {
    it('should return a user by email', async () => {
      const result = await controller.getUserByEmail('john@example.com');

      expect(mockUserService.getUserByEmail).toHaveBeenCalledWith(
        'john@example.com',
      );
      expect(result).toEqual(mockUser);
    });

    it('should handle email parameter correctly', async () => {
      await controller.getUserByEmail('test@example.com');

      expect(mockUserService.getUserByEmail).toHaveBeenCalledWith(
        'test@example.com',
      );
    });
  });

  describe('error paths', () => {
    it('createUser propagates Error', async () => {
      mockUserService.createUser.mockRejectedValueOnce(new Error('boom'));
      await expect(
        controller.createUser({ name: 'a', email: 'b@c' } as any),
      ).rejects.toThrow('boom');
    });

    it('createUser propagates non-Error', async () => {
      mockUserService.createUser.mockRejectedValueOnce('x');
      await expect(
        controller.createUser({ name: 'a', email: 'b@c' } as any),
      ).rejects.toBe('x');
    });

    it('getUserById throws 404 when missing', async () => {
      mockUserService.getUserById.mockResolvedValueOnce(null);
      await expect(controller.getUserById('miss')).rejects.toThrow(
        HttpException,
      );
    });

    it('updateUser throws 404 when not found', async () => {
      mockUserService.updateUser.mockResolvedValueOnce(null);
      await expect(controller.updateUser('miss', {})).rejects.toThrow(
        HttpException,
      );
    });

    it('updateUser propagates Error', async () => {
      mockUserService.updateUser.mockRejectedValueOnce(new Error('fail'));
      await expect(controller.updateUser('1', {})).rejects.toThrow('fail');
    });

    it('updateUser propagates non-Error', async () => {
      mockUserService.updateUser.mockRejectedValueOnce('x');
      await expect(controller.updateUser('1', {})).rejects.toBe('x');
    });

    it('deleteUser propagates Error', async () => {
      mockUserService.deleteUser.mockRejectedValueOnce(new Error('fail'));
      await expect(controller.deleteUser('1')).rejects.toThrow('fail');
    });

    it('deleteUser propagates non-Error', async () => {
      mockUserService.deleteUser.mockRejectedValueOnce('x');
      await expect(controller.deleteUser('1')).rejects.toBe('x');
    });

    it('getUserByEmail throws 404 when missing', async () => {
      mockUserService.getUserByEmail.mockResolvedValueOnce(null);
      await expect(controller.getUserByEmail('m@x')).rejects.toThrow(
        HttpException,
      );
    });
  });
});
