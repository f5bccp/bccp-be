FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY nest-cli.json tsconfig.json tsconfig.build.json ./
COPY libs ./libs
COPY apps/news ./apps/news

RUN npm run build news


FROM node:24-alpine AS local

WORKDIR /app

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist/apps/news ./

CMD ["node", "main.js"]


FROM node:24-alpine AS prod

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY ./dist/apps/news ./

RUN test -f main.js

CMD ["node", "main.js"]
