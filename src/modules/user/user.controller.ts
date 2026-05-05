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
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto } from '../../dtos/user.dto';

@ApiTags('user')
@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Server error' })
  async createUser(@Body() createUserDto: CreateUserDto) {
    this.logger.log(`Creating user with email: ${createUserDto.email}`);
    try {
      const user = await this.userService.createUser(createUserDto);
      this.logger.log(`User created successfully: ${user.id}`);
      return user;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to create user: ${errorMessage}`);
      throw error;
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'List of all users' })
  async getAllUsers() {
    this.logger.log('Fetching all users');
    const users = await this.userService.getAllUsers();
    this.logger.log(`Retrieved ${users.length} users`);
    return users;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User details' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserById(@Param('id') id: string) {
    this.logger.log(`Fetching user with ID: ${id}`);
    const user = await this.userService.getUserById(id);
    if (!user) {
      this.logger.warn(`User not found with ID: ${id}`);
      throw new HttpException(
        { error: 'User not found', statusCode: HttpStatus.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      );
    }
    this.logger.log(`User found: ${user.id}`);
    return user;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    this.logger.log(`Updating user with ID: ${id}`);
    try {
      const user = await this.userService.updateUser(id, updateUserDto);
      if (!user) {
        this.logger.warn(`User not found for update with ID: ${id}`);
        throw new HttpException(
          { error: 'User not found', statusCode: HttpStatus.NOT_FOUND },
          HttpStatus.NOT_FOUND,
        );
      }
      this.logger.log(`User updated successfully: ${user.id}`);
      return user;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to update user: ${errorMessage}`);
      throw error;
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async deleteUser(@Param('id') id: string) {
    this.logger.log(`Deleting user with ID: ${id}`);
    try {
      await this.userService.deleteUser(id);
      this.logger.log(`User deleted successfully: ${id}`);
      return { message: 'User deleted successfully', id };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error(`Failed to delete user: ${errorMessage}`);
      throw error;
    }
  }

  @Get('email/:email')
  @ApiOperation({ summary: 'Get user by email' })
  @ApiResponse({ status: 200, description: 'User details' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUserByEmail(@Param('email') email: string) {
    this.logger.log(`Fetching user with email: ${email}`);
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      this.logger.warn(`User not found with email: ${email}`);
      throw new HttpException(
        { error: 'User not found', statusCode: HttpStatus.NOT_FOUND },
        HttpStatus.NOT_FOUND,
      );
    }
    this.logger.log(`User found: ${user.id}`);
    return user;
  }
}
