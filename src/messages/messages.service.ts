import { Injectable } from '@nestjs/common';
import { Message } from './message.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MessagesService {

    constructor(@InjectRepository(Message) private messageRepository: Repository<Message>) { }

    async create(content: string, senderId: string) {
        const message = this.messageRepository.create({ content, senderId });
        return this.messageRepository.save(message);
    }

    async findAll() {
        return this.messageRepository.find({ order: { createdAt: 'ASC' } });
    }
}
