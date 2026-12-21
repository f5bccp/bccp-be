import dotenv from 'dotenv';
import nconf from 'nconf';
import type z from 'zod';

import { NESTED_VALUE_SEPARATOR } from './config.constants';

dotenv.config();

nconf.env({
  separator: NESTED_VALUE_SEPARATOR,
  parseValues: true,
});

export const loadConfig = <Schema extends z.ZodType>(
  schema: Schema,
): z.output<Schema> => {
  return schema.parse(nconf.get());
};
