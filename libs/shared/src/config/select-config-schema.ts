import z from 'zod';

import { configSchema, type Config } from './config.validation';

type Section = keyof Config;
type ConfigPath = {
  [Group in Section]: `${Group}.${keyof Config[Group] & string}`;
}[Section];

type FieldFor<
  Path,
  Group extends Section,
> = Path extends `${Group}.${infer Field}` ? Field : never;

export type SelectedConfig<Paths extends ConfigPath> = {
  [
    Group in Section as FieldFor<Paths, Group> extends never ? never : Group
  ]: Pick<Config[Group], FieldFor<Paths, Group> & keyof Config[Group]>;
};

export const selectConfigSchema = <const Paths extends readonly ConfigPath[]>(
  paths: Paths,
): z.ZodType<SelectedConfig<Paths[number]>> => {
  const catalog: Record<string, { shape: Record<string, z.ZodType> }> =
    configSchema.shape;
  const fields: Record<string, Record<string, z.ZodType>> = {};

  for (const path of paths) {
    const [group, field] = path.split('.');
    const validator = catalog[group]?.shape[field];
    if (!validator) throw new Error(`Unknown config field: ${path}`);

    (fields[group] ??= {})[field] = validator;
  }

  // The paths and their validators both come from the same catalog.
  return z.object(
    Object.fromEntries(
      Object.entries(fields).map(([group, shape]) => [group, z.object(shape)]),
    ),
  ) as unknown as z.ZodType<SelectedConfig<Paths[number]>>;
};
