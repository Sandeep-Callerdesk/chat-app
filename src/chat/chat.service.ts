import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Message)
    private repo: Repository<Message>,
  ) {}

  async saveMessage(data: any) {
    const message = this.repo.create({
      content: data.message,
      room: data.room,
      sender: { id: data.userId },
    });

    return this.repo.save(message);
  }

  async getRoomMessages(room: string) {
    return this.repo.find({
      where: { room },
      relations: ['sender'],
      order: { createdAt: 'ASC' },
    });
  }
}