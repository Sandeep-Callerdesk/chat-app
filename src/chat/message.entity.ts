import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    content: string;

    @ManyToOne(() => User)
    sender: User;

    @Column()
    room: string;

    @Column({ default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}