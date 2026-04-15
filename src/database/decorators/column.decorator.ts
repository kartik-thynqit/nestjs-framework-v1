import 'reflect-metadata';

export interface ColumnOptions {
  type: 'string' | 'number' | 'boolean' | 'date';
  required?: boolean;
  isPrimary?: boolean;
  unique?: boolean;
  default?: unknown;
}

export const COLUMN_METADATA = 'framework:columns';

export function Column(options: ColumnOptions): PropertyDecorator {
  return (target: object, propertyKey: string | symbol) => {
    const columns = Reflect.getMetadata(COLUMN_METADATA, target.constructor) ?? [];
    columns.push({ propertyKey, ...options });
    Reflect.defineMetadata(COLUMN_METADATA, columns, target.constructor);
  };
}
