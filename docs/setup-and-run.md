# Setup and run

## Prerequisites

- Node.js 24 and npm for the root scripts.
- Docker Engine or Docker Desktop with the Compose plugin for the container stack.
- A root `.env` file. No example file is checked in; see [configuration by service](service-configuration.md) for the application keys. Set **only local development credentials** in this file.

## Run the local Compose stack

Compose runs Postgres, RabbitMQ, MailDev, S3-compatible Silo (service name `minio`) and an Nginx public proxy. The applications are the API gateway and the identity, billiard tables, booking, tournaments, statistics, news, notification and storage services.

Use container-reachable addresses in `.env`: `DB__HOST=postgres`, `RABBITMQ__HOST=rabbitmq` and `MAIL_SERVER__HOST=maildev`. Set `API_GATEWAY__HOST=0.0.0.0` for the proxy to reach it. Use the same DB, RabbitMQ and S3 credentials as the corresponding infrastructure containers; Compose derives those credentials from the environment variables. Set `API_DOMAIN`, `RMQ_DOMAIN`, `MAILDEV_DOMAIN` and `S3_DOMAIN` to local hostnames that resolve to the Docker host. The public proxy listens on host port 80. Set `API_GATEWAY__CLIENT_ORIGIN` to the frontend origin, not to the API hostname. The S3 endpoint used in browser-facing signed URLs must also be reachable from the browser.

From the repository root, initialize the database before bringing up the apps on a fresh stack:

```bash
npm ci
docker compose up -d postgres
npm run docker:migrations:run
docker compose up --build
```

The `migrations` service uses the `tools` profile and waits for healthy Postgres when explicitly run by the script. It does not run as part of ordinary `docker compose up`. When updating an existing database, apply pending migrations separately before starting code that needs the changed schema.

All apps depend on RabbitMQ. Identity, billiard tables, booking, tournaments, statistics and news also need Postgres. Notification uses MailDev in local Compose; storage uses the S3-compatible service.

Set `API_GATEWAY__SHOW_DOCS=true` to enable `http://<API_DOMAIN>/docs/swagger`, `http://<API_DOMAIN>/docs/openapi.json` and the redirect from `/`. All three are disabled by default. If a proxy strips a path prefix such as `/api`, redirect `/api` to `/api/` at the proxy so browsers resolve the relative Swagger redirect under that prefix.

## Run an app directly with Nest

```bash
npm ci
npm run build:all
npm run start:dev -- api-gateway
```

Replace `api-gateway` with another application name from `nest-cli.json` to run that app instead. The direct host run uses host-reachable dependency addresses, not Compose-only DNS names. The checked-in Compose file publishes only the proxy port, not the database or broker ports. Without the proxy, browse to the host and port configured by `API_GATEWAY__HOST` and `API_GATEWAY__PORT`.

## Migrations

Run commands from the repository root. The CLI uses the five `DB__*` settings only; see [the migration workflow](data-layer.md#migrations).

| Action | Host with a reachable Postgres | Local Compose |
| --- | --- | --- |
| Generate | `npm run migrations:generate -- <name>` | `npm run docker:migrations:generate -- <name>` |
| Show | `npm run migrations:show` | `npm run docker:migrations:show` |
| Apply | `npm run migrations:run` | `npm run docker:migrations:run` |
| Revert last | `npm run migrations:revert` | `npm run docker:migrations:revert` |

### Deployment image

The `prod` target of `apps/migrations/Dockerfile` contains the compiled DataSource and migrations. Its default command applies pending migrations and exits. Run the image from the same backend release once, after Postgres is ready and before updating application services. Provide only the five `DB__*` settings; no source mount is required.

The database role needs permission to apply the migrations, including access to the `uuid-ossp` extension used by the schema. Install the extension in advance if the migration role cannot create it. Stop rollout on a nonzero migration exit. Rolling back app images does not undo schema changes.

## Tests and deployment

Run `npm test` (or `npm run test:coverage` for coverage). GitHub Actions build and publish container images to GHCR; the workflows do not deploy them automatically.
