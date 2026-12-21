import { selectConfigSchema } from '@app/shared/config/select-config-schema';

export const migrationsConfigSchema = selectConfigSchema([
  'DB.HOST',
  'DB.PORT',
  'DB.USER',
  'DB.PASSWORD',
  'DB.NAME',
]);
