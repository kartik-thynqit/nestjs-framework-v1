import { BaseRepository } from './base.repository';

export class MemoryRepository<T extends { id?: string | number }> implements BaseRepository<T> {
  private readonly store = new Map<string | number, T>();

  async findAll(): Promise<T[]> {
    return Array.from(this.store.values());
  }

  async findById(id: string | number): Promise<T | null> {
    return this.store.get(id) ?? null;
  }

  async create(data: Partial<T>): Promise<T> {
    const id = (data.id ?? `${Date.now()}-${Math.floor(Math.random() * 1000)}`) as string | number;
    const entity = { ...data, id } as T;
    this.store.set(id, entity);
    return entity;
  }

  async update(id: string | number, data: Partial<T>): Promise<T | null> {
    const existing = this.store.get(id);
    if (!existing) {
      return null;
    }

    const updated = { ...existing, ...data, id } as T;
    this.store.set(id, updated);
    return updated;
  }

  async delete(id: string | number): Promise<boolean> {
    return this.store.delete(id);
  }
}
