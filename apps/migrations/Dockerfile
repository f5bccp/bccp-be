FROM node:24-alpine AS local

WORKDIR /app

COPY package*.json ./

RUN npm ci


FROM node:24-alpine AS prod

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --chown=node:node ./dist/apps/migrations ./
RUN test -f ./apps/migrations/src/data-source.js

USER node
CMD ["node", "./node_modules/typeorm/cli.js", "migration:run", "-d", "./apps/migrations/src/data-source.js"]
