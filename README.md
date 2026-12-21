# BCCP Backend

NestJS backend for the Billiard Club Control Platform: an HTTP API gateway and domain services connected through RabbitMQ.

- [Setup and local run](docs/setup-and-run.md)
- [Environment variables by service](docs/service-configuration.md)
- [Database and migrations](docs/data-layer.md)
- [Architecture](docs/architecture.md)

Use Node.js 24 and npm. Docker with Compose is needed for the local stack.

```bash
npm ci
npm test
npm run build:all
```

GitHub Actions build and publish images to GHCR. This repository does not deploy them to a server automatically.
