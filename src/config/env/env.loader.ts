/**
 * Copyright (c) 2026 Thynqit Labs
 * All rights reserved.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENV_FILE_NAME } from './env.constants';
import { EnvironmentShape } from './env.types';

function parsePrimitive(rawValue: string): string | boolean | number {
  const value = rawValue.trim();

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  if (/^-?\d+$/.test(value)) {
    return Number(value);
  }

  return value.replace(/^['"]|['"]$/g, '');
}

function parseEnvFile(contents: string): Record<string, string | boolean | number> {
  return contents.split(/\r?\n/).reduce<Record<string, string | boolean | number>>((accumulator, line) => {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      return accumulator;
    }

    const delimiterIndex = trimmed.indexOf('=');
    if (delimiterIndex <= 0) {
      return accumulator;
    }

    const key = trimmed.slice(0, delimiterIndex).trim();
    const value = trimmed.slice(delimiterIndex + 1);
    accumulator[key] = parsePrimitive(value);
    return accumulator;
  }, {});
}

export function loadEnvironment(): EnvironmentShape {
  const envFilePath = join(process.cwd(), ENV_FILE_NAME);
  const fileValues =
    existsSync(envFilePath) ? parseEnvFile(readFileSync(envFilePath, 'utf-8')) : {};

  return {
    ...fileValues,
    ...process.env,
  } as EnvironmentShape;
}
