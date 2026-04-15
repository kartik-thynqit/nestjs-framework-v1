import { EntityConfigOptions } from '../interfaces/entity-config-options.interface';

const ENTITY_CONFIG_METADATA = 'framework:entity_config';

export function EntityConfig(options?: EntityConfigOptions): ClassDecorator {
  return (target: object) => {
    Reflect.defineMetadata(ENTITY_CONFIG_METADATA, options ?? {}, target);
  };
}

export function getEntityConfig(target: object): EntityConfigOptions | undefined {
  return Reflect.getMetadata(ENTITY_CONFIG_METADATA, target);
}
