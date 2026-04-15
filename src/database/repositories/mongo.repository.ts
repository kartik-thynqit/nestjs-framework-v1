import { BaseRepository } from './base.repository';

export class MongoRepository<T> implements BaseRepository<T> {
  constructor(private readonly model: any) {}

  async findAll(): Promise<T[]> {
    return this.model.find().exec();
  }

  async findById(id: string | number): Promise<T | null> {
    return this.model.findById(id).exec();
  }

  async create(data: Partial<T>): Promise<T> {
    const created = new this.model(data);
    return created.save() as Promise<T>;
  }

  async update(id: string | number, data: Partial<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async delete(id: string | number): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return result !== null;
  }
}
