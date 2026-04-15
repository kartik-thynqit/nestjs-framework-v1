import { DatabaseName } from '../enums/database-name.enum';
import { DatabaseType } from '../enums/database-type.enum';

export interface DatabaseOptions {
  name: DatabaseName;
  type: DatabaseType;
  uri?: string;
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  database?: string;
  synchronize?: boolean;
  retryAttempts: number;
  retryDelayMs: number;
  connectionTimeoutMs: number;
}
