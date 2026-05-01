import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  age: number;

  @Column({ nullable: true })
  fitnessLevel: string; // beginner, intermediate, advanced

  @Column({ nullable: true })
  goals: string; // weight loss, muscle gain, endurance, flexibility

  @Column({ nullable: true })
  injuries: string;

  @Column({ nullable: true })
  vapiPhoneNumber: string;

  @Column({ nullable: true })
  vapiAssistantId: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
