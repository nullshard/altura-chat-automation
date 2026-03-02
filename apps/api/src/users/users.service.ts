import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UserActivityDto } from '../organization/dto/user-activity.dto';

type UserInsert = typeof import('@repo/drizzle').user.$inferInsert;

export type CreateUserInput = { email?: string; fullName?: string | null; id: string };

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async create(data: UserInsert | CreateUserInput) {
    return this.usersRepository.create(data as UserInsert);
  }

  async findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async findById(id: string) {
    return this.usersRepository.findById(id);
  }

  async deactivateUser(userId: string, reason?: string) {
    return this.usersRepository.deactivateUser(userId);
  }

  async activateUser(userId: string) {
    return this.usersRepository.activateUser(userId);
  }

  async getUserActivity(userId: string, organizationId: string): Promise<UserActivityDto> {
    return this.usersRepository.getUserActivity(userId, organizationId);
  }
}
