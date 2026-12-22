# Configuration by service

The shared catalog in `libs/shared/src/config/config.validation.ts` defines names and Zod validators once. Each app subscribes to what it uses with `selectConfigSchema([...])` in `apps/<service>/src/<service>.config.ts`. The loader maps env names like `JWT__SECRET` to the nested `JWT.SECRET` shape before validation. Only the explicitly selected fields are validated; adding a field to a group does not make it required by existing services. The TypeORM CLI uses the same loader and validates only the database settings selected by `migrations.config.ts`.

Use dotted paths such as `JWT.SECRET` in code and names such as `JWT__SECRET` in `.env`. Each Nest app registers its own config class and reads fields directly, such as `config.JWT.SECRET`. The migration CLI loads its selected schema directly, without Nest.

Local Compose still passes the same root `.env` into each app and the migration container. Selecting fields limits validation and what the config object exposes; it does not isolate the process environment. The table lists required application inputs, not every variable passed by Compose. See [setup and run](setup-and-run.md) for the infrastructure and proxy settings.

## Environment variable reference

| Service | Environment variables |
| --- | --- |
| `api-gateway` | `API_GATEWAY__HOST`, `API_GATEWAY__PORT`, `API_GATEWAY__CLIENT_ORIGIN`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `JWT__SECRET`, `IDENTITY__RMQ_QUEUE`, `BILLIARD_TABLES__RMQ_QUEUE`, `BOOKING__RMQ_QUEUE`, `TOURNAMENTS__RMQ_QUEUE`, `STATISTICS__RMQ_QUEUE`, `NEWS__RMQ_QUEUE` |
| `billiard-tables` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `BILLIARD_TABLES__RMQ_QUEUE`, `STORAGE__RMQ_QUEUE` |
| `booking` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `BOOKING__RMQ_QUEUE` |
| `identity` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `JWT__SECRET`, `JWT__ACCESS_EXPIRES`, `JWT__REFRESH_EXPIRES`, `JWT__ACTIVATION_EXPIRES`, `IDENTITY__RMQ_QUEUE`, `IDENTITY__ACTIVATION_URL`, `NOTIFICATION__RMQ_QUEUE`, `STORAGE__RMQ_QUEUE` |
| `migrations` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME` |
| `news` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `NEWS__RMQ_QUEUE`, `STORAGE__RMQ_QUEUE` |
| `notification` | `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `MAIL_SERVER__HOST`, `MAIL_SERVER__PORT`, `MAIL_SERVER__USER`, `MAIL_SERVER__PASSWORD`, `MAIL_SERVER__SECURE`, `NOTIFICATION__RMQ_QUEUE`, `NOTIFICATION__SENDER_NAME`, `NOTIFICATION__SENDER_EMAIL` |
| `statistics` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `STATISTICS__RMQ_QUEUE` |
| `storage` | `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `S3__ENDPOINT`, `S3__PORT`, `S3__ACCESS_KEY_ID`, `S3__SECRET_ACCESS_KEY`, `S3__SECURE`, `S3__REGION`, `STORAGE__RMQ_QUEUE` |
| `tournaments` | `DB__HOST`, `DB__PORT`, `DB__USER`, `DB__PASSWORD`, `DB__NAME`, `RABBITMQ__HOST`, `RABBITMQ__PORT`, `RABBITMQ__USER`, `RABBITMQ__PASSWORD`, `TOURNAMENTS__RMQ_QUEUE` |

Gateway and identity must agree on `JWT__SECRET`. RabbitMQ producers and consumers must agree on their broker and queue names. Services do not need the other settings of their peers.

### Optional Gateway version endpoint

Set `API_GATEWAY__SHOW_VERSIONS=true` to enable `GET /version`; leave it unset or set it to `false` to hide the endpoint. Other services do not read this setting.

### Service build version

Any Webpack-built service can use `import { BUILD_VERSION } from '@app/shared/constants'` to read its own build version. CI passes `APP_BUILD_VERSION` to Webpack during the build. The value is `develop-<short-sha>` on develop and the package version on main. Local builds default to `local`. Container environment variables cannot override the embedded version.

When changing a service schema, update its row here.
