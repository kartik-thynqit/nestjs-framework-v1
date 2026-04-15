import { Column } from '../../../../database/decorators/column.decorator';
import { EntityConfig } from '../../../../database/decorators/entity-config.decorator';
import { DatabaseName } from '../../../../database/enums/database-name.enum';

@EntityConfig({ connectionEnv: 'PRODUCT_DB_CONNECTION' })
export class UserEntity {
  @Column({ type: 'string', isPrimary: true })
  id!: string;

  @Column({ type: 'string', required: true })
  name!: string;

  @Column({ type: 'string', required: true, unique: true })
  email!: string;

  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @Column({ type: 'date' })
  createdAt!: Date;
}
