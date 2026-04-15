import { Injectable } from '@nestjs/common';
import { INVALID_EMAIL_MESSAGE, USER_NOT_FOUND_CODE } from '../../../shared/constants/error.constants';
import { EMAIL_REGEX } from '../../../shared/constants/regex.constants';
import { AppError } from '../../../shared/errors/app.error';
import { ValidationError } from '../../../shared/errors/validation.error';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserEntity } from './entities/user.entity';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll(): Promise<UserEntity[]> {
    return this.usersRepository.findAll();
  }

  async findOne(id: string): Promise<UserEntity> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new AppError(USER_NOT_FOUND_CODE, `User ${id} was not found.`, 404);
    }

    return user;
  }

  async create(payload: CreateUserDto): Promise<UserEntity> {
    this.validateEmail(payload.email);
    return this.usersRepository.create({
      ...payload,
      isActive: true,
      createdAt: new Date(),
    });
  }

  async update(id: string, payload: UpdateUserDto): Promise<UserEntity> {
    if (payload.email) {
      this.validateEmail(payload.email);
    }

    const updated = await this.usersRepository.update(id, payload);
    if (!updated) {
      throw new AppError(USER_NOT_FOUND_CODE, `User ${id} was not found.`, 404);
    }

    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const deleted = await this.usersRepository.delete(id);
    if (!deleted) {
      throw new AppError(USER_NOT_FOUND_CODE, `User ${id} was not found.`, 404);
    }

    return { deleted };
  }

  private validateEmail(email: string): void {
    if (!EMAIL_REGEX.test(email)) {
      throw new ValidationError(INVALID_EMAIL_MESSAGE);
    }
  }
}
