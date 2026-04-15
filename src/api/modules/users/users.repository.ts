import { Injectable } from '@nestjs/common';
import { BaseRepository } from '../../../database/repositories/base.repository';
import { RepositoryFactory } from '../../../database/repositories/repository.factory';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersRepository {
  private readonly repository: BaseRepository<UserEntity>;

  constructor(private readonly repositoryFactory: RepositoryFactory) {
    this.repository = this.repositoryFactory.getRepository(UserEntity);
  }

  findAll(): Promise<UserEntity[]> {
    return this.repository.findAll();
  }

  findById(id: string): Promise<UserEntity | null> {
    return this.repository.findById(id);
  }

  create(data: Partial<UserEntity>): Promise<UserEntity> {
    return this.repository.create(data);
  }

  update(id: string, data: Partial<UserEntity>): Promise<UserEntity | null> {
    return this.repository.update(id, data);
  }

  delete(id: string): Promise<boolean> {
    return this.repository.delete(id);
  }
}
