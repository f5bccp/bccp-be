import { Test } from '@nestjs/testing';
import nconf from 'nconf';
import z from 'zod';

import { ConfigModule } from './config.module';
import { createConfigService } from './config.service';
import { loadConfig } from './load-config';
import { selectConfigSchema } from './select-config-schema';

jest.mock('dotenv', () => ({ config: jest.fn() }));

const configSchema = z.object({
  EXAMPLE: z.object({ PORT: z.coerce.number() }),
  UNRELATED: z.object({ NAME: z.string() }),
});
const exampleSchema = configSchema.pick({ EXAMPLE: true });

describe('shared config', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('validates only the schema supplied to the loader', () => {
    jest.spyOn(nconf, 'get').mockReturnValue({
      EXAMPLE: { PORT: '8080' },
      UNRELATED: { NAME: null },
    });

    expect(loadConfig(exampleSchema)).toEqual({ EXAMPLE: { PORT: 8080 } });
  });

  it('provides the parsed fields through Nest without an app-specific schema', async () => {
    jest.spyOn(nconf, 'get').mockReturnValue({
      EXAMPLE: { PORT: '8080' },
    });
    class ExampleConfig extends createConfigService(exampleSchema) {}
    const context = await Test.createTestingModule({
      imports: [ConfigModule.forService(ExampleConfig)],
    }).compile();

    try {
      expect(context.get(ExampleConfig).EXAMPLE.PORT).toBe(8080);
    } finally {
      await context.close();
    }
  });

  it('rejects invalid fields selected by the schema', () => {
    jest.spyOn(nconf, 'get').mockReturnValue({
      EXAMPLE: { PORT: 'invalid' },
    });

    expect(() => loadConfig(exampleSchema)).toThrow(/PORT/);
  });

  it('selects exact fields and reuses their original validators', () => {
    const schema = selectConfigSchema([
      'JWT.SECRET',
      'STORAGE.RMQ_QUEUE',
      'DB.PORT',
    ]);

    expect(
      schema.parse({
        JWT: { SECRET: 'test-secret', ACCESS_EXPIRES: false },
        STORAGE: { RMQ_QUEUE: 'storage', PRIVATE_FIELD: 'ignored' },
        DB: { PORT: '5432' },
      }),
    ).toEqual({
      JWT: { SECRET: 'test-secret' },
      STORAGE: { RMQ_QUEUE: 'storage' },
      DB: { PORT: 5432 },
    });

    expect(() =>
      schema.parse({
        JWT: { SECRET: 'test-secret' },
        STORAGE: {},
        DB: { PORT: '5432' },
      }),
    ).toThrow(/RMQ_QUEUE/);
  });
});
