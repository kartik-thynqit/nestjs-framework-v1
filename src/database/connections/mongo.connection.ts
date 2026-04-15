import { Injectable } from '@nestjs/common';
import { COLUMN_METADATA } from '../decorators/column.decorator';
import { DatabaseOptions } from '../interfaces/database-options.interface';

function mapMongoType(type: string) {
  if (type === 'string') {
    return String;
  }

  if (type === 'number') {
    return Number;
  }

  if (type === 'boolean') {
    return Boolean;
  }

  return Date;
}

@Injectable()
export class MongoConnection {
  async connect(options: DatabaseOptions): Promise<unknown> {
    if (!options.uri) {
      throw new Error('MongoDB URI is missing.');
    }

    let mongoosePackage: any;
    try {
      mongoosePackage = require('mongoose');
    } catch {
      throw new Error('MongoDB configuration exists, but the `mongoose` package is not installed.');
    }

    const connection = await mongoosePackage.createConnection(options.uri).asPromise();
    return connection;
  }

  registerEntity(connection: any, entity: any): any {
    if (connection.models?.[entity.name]) {
      return connection.models[entity.name];
    }

    const columns = Reflect.getMetadata(COLUMN_METADATA, entity) ?? [];
    const schemaDefinition = columns.reduce((accumulator: Record<string, unknown>, column: any) => {
      if (column.isPrimary) {
        return accumulator;
      }

      accumulator[column.propertyKey] = {
        type: mapMongoType(column.type),
        required: column.required ?? false,
        unique: column.unique ?? false,
        default: column.default,
      };
      return accumulator;
    }, {});

    const schema = entity.prototype?.schema ?? new connection.base.Schema(schemaDefinition, { timestamps: true });
    return connection.model(entity.name, schema);
  }
}
