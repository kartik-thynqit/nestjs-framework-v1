import { Injectable } from '@nestjs/common';
import { COLUMN_METADATA } from '../decorators/column.decorator';
import { DatabaseOptions } from '../interfaces/database-options.interface';

function mapSqlType(type: string): string {
  if (type === 'string') {
    return 'varchar';
  }

  if (type === 'number') {
    return 'integer';
  }

  if (type === 'boolean') {
    return 'boolean';
  }

  return 'timestamp';
}

@Injectable()
export class PostgresConnection {
  async connect(options: DatabaseOptions): Promise<unknown> {
    let typeormPackage: any;
    try {
      typeormPackage = require('typeorm');
    } catch {
      throw new Error('SQL configuration exists, but the `typeorm` package is not installed.');
    }

    const dataSource = new typeormPackage.DataSource({
      type: options.type.toLowerCase(),
      host: options.host,
      port: options.port,
      username: options.username,
      password: options.password,
      database: options.database,
      entities: [],
      synchronize: options.synchronize ?? false,
    });

    return dataSource.initialize();
  }

  registerEntity(dataSource: any, entity: any): any {
    if (dataSource.entityMetadatas?.some((metadata: any) => metadata.name === entity.name)) {
      return dataSource.getRepository(entity);
    }

    const typeormPackage = require('typeorm');
    const columns = Reflect.getMetadata(COLUMN_METADATA, entity) ?? [];
    const entitySchema = new typeormPackage.EntitySchema({
      name: entity.name,
      target: entity,
      columns: columns.reduce((accumulator: Record<string, unknown>, column: any) => {
        accumulator[column.propertyKey] = {
          type: mapSqlType(column.type),
          primary: column.isPrimary ?? false,
          generated: column.isPrimary ? 'increment' : undefined,
          nullable: column.required === false,
          unique: column.unique ?? false,
          default: column.default,
        };
        return accumulator;
      }, {}),
    });

    if (!dataSource.options.entities) {
      dataSource.options.entities = [];
    }

    dataSource.options.entities.push(entitySchema);
    return dataSource.getRepository(entitySchema.options.target ?? entity);
  }
}
