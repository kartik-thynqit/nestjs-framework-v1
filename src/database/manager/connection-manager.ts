import { Injectable } from '@nestjs/common';
import { DatabaseName } from '../enums/database-name.enum';

@Injectable()
export class ConnectionManager {
  private readonly connections = new Map<DatabaseName, unknown>();
  private readonly statuses = new Map<DatabaseName, string>();

  setConnection(name: DatabaseName, connection: unknown): void {
    this.connections.set(name, connection);
    this.statuses.set(name, 'connected');
  }

  setStatus(name: DatabaseName, status: string): void {
    this.statuses.set(name, status);
  }

  getConnection<T = unknown>(name: DatabaseName): T | undefined {
    return this.connections.get(name) as T | undefined;
  }

  hasConnection(name: DatabaseName): boolean {
    return this.connections.has(name);
  }

  getStatuses(): Record<string, string> {
    return Object.fromEntries(this.statuses.entries());
  }
}
