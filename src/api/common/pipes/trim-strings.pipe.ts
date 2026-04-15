import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

function trimValue(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.trim();
  }

  if (Array.isArray(value)) {
    return value.map(trimValue);
  }

  if (value && typeof value === 'object') {
    return Object.entries(value).reduce<Record<string, unknown>>((accumulator, [key, nestedValue]) => {
      accumulator[key] = trimValue(nestedValue);
      return accumulator;
    }, {});
  }

  return value;
}

@Injectable()
export class TrimStringsPipe implements PipeTransform {
  transform(value: unknown, _metadata: ArgumentMetadata): unknown {
    return trimValue(value);
  }
}
