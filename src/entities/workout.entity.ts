import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('workouts')
export class Workout {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column()
  date: Date;

  @Column()
  name: string; // e.g., "Chest and Triceps"

  @Column({ type: 'text' })
  exercises: string; // JSON array of exercises

  @Column({ nullable: true })
  duration: number; // in minutes

  @Column({ nullable: true })
  difficulty: string; // easy, medium, hard

  @Column({ default: 'planned' })
  status: string; // planned, in-progress, completed

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;
}
