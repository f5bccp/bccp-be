FROM node:24-alpine as local

WORKDIR /app

COPY package*.json ./

RUN npm ci


FROM node:24-alpine as prod

WORKDIR /app

COPY package*.json ./

RUN npm ci
