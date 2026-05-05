import { IsString, IsEmail, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  name!: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: '1234567890', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 28, required: false })
  @IsOptional()
  @IsNumber()
  age?: number;

  @ApiProperty({ example: 'beginner', required: false })
  @IsOptional()
  @IsString()
  fitness_level?: string;

  @ApiProperty({ example: 'muscle gain', required: false })
  @IsOptional()
  @IsString()
  goals?: string;

  @ApiProperty({ example: 'lower back pain', required: false })
  @IsOptional()
  @IsString()
  injuries?: string;
}

export class UpdateUserDto {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: '+919876543210', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 28, required: false })
  @IsOptional()
  @IsNumber()
  age?: number;

  @ApiProperty({ example: 'intermediate', required: false })
  @IsOptional()
  @IsString()
  fitness_level?: string;

  @ApiProperty({ example: 'weight loss', required: false })
  @IsOptional()
  @IsString()
  goals?: string;

  @ApiProperty({ example: 'none', required: false })
  @IsOptional()
  @IsString()
  injuries?: string;
}
