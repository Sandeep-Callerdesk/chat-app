import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(username: string, password: string) {
    const user = this.userRepo.create({ username, password });
    return this.userRepo.save(user);
  }

  async findOne(username: string) {
    return this.userRepo.findOne({ where: { username } });
  }
}