import type z from 'zod';

import { loadConfig } from './load-config';

export const createConfigService = <Schema extends z.ZodType<object>>(
  schema: Schema,
): new () => z.output<Schema> => {
  class ServiceConfig {
    constructor() {
      Object.assign(this, loadConfig(schema));
    }
  }

  return ServiceConfig as new () => z.output<Schema>;
};
