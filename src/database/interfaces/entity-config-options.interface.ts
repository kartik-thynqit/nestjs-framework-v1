import { DatabaseName } from '../enums/database-name.enum';

export interface EntityConfigOptions {
  database?: DatabaseName;
  connectionEnv?: string;
}
