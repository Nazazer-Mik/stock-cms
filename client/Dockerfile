# General Node Setup
FROM node:24-alpine AS base
WORKDIR /app

# Frontend
FROM base AS client-dev
COPY . .
RUN npm install
EXPOSE 3000
CMD [ "npm", "run", "dev" ]