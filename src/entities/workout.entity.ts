import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('workouts')
export class Workout {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user?: User;

  @Column()
  userId!: string;

  @Column()
  date!: Date;

  @Column()
  name!: string;

  @Column({ type: 'text' })
  exercises!: string;

  @Column({ nullable: true })
  duration?: number;

  @Column({ nullable: true })
  difficulty?: string;

  @Column({ default: 'planned' })
  status!: string;

  @Column({ nullable: true })
  notes?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ type: 'datetime', nullable: true })
  updatedAt?: Date;
}
