FROM node:22.13.0-alpine AS builder
RUN mkdir /store
WORKDIR /store
COPY . .
RUN npm install
RUN npm run build

FROM node:22.13.0-alpine
RUN mkdir -p /store
WORKDIR /store
COPY --from=builder /store/dist .
COPY --from=builder /store/prisma/ ./prisma/
COPY --from=builder /store/node_modules ./node_modules
COPY ./docker-entrypoint.sh .

ENTRYPOINT ["/bin/sh", "./docker-entrypoint.sh"]