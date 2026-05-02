import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('conversations')
export class Conversation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user?: User;

  @Column()
  userId!: string;

  @Column({ type: 'text' })
  messages!: string;

  @Column({ nullable: true })
  sessionId?: string;

  @Column({ default: 'active' })
  status!: string;

  @Column({ nullable: true })
  duration?: number;

  @CreateDateColumn()
  startedAt!: Date;

  @Column({ nullable: true })
  endedAt?: Date;

  @Column({ nullable: true })
  transcript?: string;

  @Column({ nullable: true })
  exerciseRecommendations?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ type: 'datetime', nullable: true })
  updatedAt?: Date;
}
