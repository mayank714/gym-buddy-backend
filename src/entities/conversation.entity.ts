import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('conversations')
export class Conversation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column({ type: 'text' })
  messages: string; // JSON stringified messages

  @Column({ nullable: true })
  sessionId: string; // VAPI session ID

  @Column({ default: 'active' })
  status: string; // active, ended

  @Column({ nullable: true })
  duration: number; // in seconds

  @CreateDateColumn()
  startedAt: Date;

  @Column({ nullable: true })
  endedAt: Date;

  @Column({ nullable: true })
  transcript: string;

  @Column({ nullable: true })
  exerciseRecommendations: string; // JSON
}
