import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { CreateUserDto, UpdateUserDto } from '../../dtos/user.dto';
import { VapiService } from '../vapi/vapi.service';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private vapiService: VapiService,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    this.logger.log(
      `[CREATE_USER] Starting user creation with email: ${createUserDto.email}`,
    );
    const user = this.userRepository.create(createUserDto);

    // Create VAPI assistant for the user
    try {
      this.logger.log(
        `[CREATE_USER] Creating VAPI assistant for: ${user.email}`,
      );
      const assistant = await this.vapiService.createAssistant(user.email);
      user.vapiAssistantId = assistant.id;
      this.logger.log(`[CREATE_USER] VAPI assistant created: ${assistant.id}`);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(
        `[CREATE_USER] Failed to create VAPI assistant: ${errorMessage}`,
      );
    }

    const savedUser = await this.userRepository.save(user);
    this.logger.log(
      `[CREATE_USER] User created successfully with ID: ${savedUser.id}`,
    );
    return savedUser;
  }

  async getAllUsers(): Promise<User[]> {
    this.logger.log('[GET_ALL_USERS] Fetching all users from database');
    const users = await this.userRepository.find();
    this.logger.log(`[GET_ALL_USERS] Retrieved ${users.length} users`);
    return users;
  }

  async getUserById(id: string): Promise<User | null> {
    this.logger.log(`[GET_USER_BY_ID] Searching for user with ID: ${id}`);
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      this.logger.warn(`[GET_USER_BY_ID] User not found with ID: ${id}`);
      return null;
    }
    this.logger.log(`[GET_USER_BY_ID] User found: ${user.id}`);
    return user;
  }

  async updateUser(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<User | null> {
    this.logger.log(`[UPDATE_USER] Updating user with ID: ${id}`);
    const user = await this.getUserById(id);
    if (!user) {
      this.logger.warn(`[UPDATE_USER] User not found with ID: ${id}`);
      return null;
    }
    await this.userRepository.update(id, updateUserDto);
    this.logger.log(`[UPDATE_USER] User updated successfully: ${id}`);
    return this.getUserById(id);
  }

  async deleteUser(id: string): Promise<void> {
    this.logger.log(`[DELETE_USER] Deleting user with ID: ${id}`);
    const user = await this.getUserById(id);
    if (!user) {
      this.logger.warn(`[DELETE_USER] User not found with ID: ${id}`);
      return;
    }
    await this.userRepository.delete(id);
    this.logger.log(`[DELETE_USER] User deleted successfully: ${id}`);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    this.logger.log(
      `[GET_USER_BY_EMAIL] Searching for user with email: ${email}`,
    );
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      this.logger.warn(
        `[GET_USER_BY_EMAIL] User not found with email: ${email}`,
      );
      return null;
    }
    this.logger.log(`[GET_USER_BY_EMAIL] User found: ${user.id}`);
    return user;
  }
}
