import { AppError } from './app.error';

export class DbError extends AppError {
  constructor(message: string) {
    super('DATABASE_ERROR', message, 500);
  }
}
