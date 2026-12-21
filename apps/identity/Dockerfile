FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY libs ./libs
COPY apps/identity ./apps/identity

RUN npm run build identity


FROM node:24-alpine AS local

WORKDIR /app

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist/apps/identity ./

CMD ["node", "main.js"]


FROM node:24-alpine AS prod

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY ./dist/apps/identity ./

RUN test -f main.js

CMD ["node", "main.js"]
