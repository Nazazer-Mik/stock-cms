# General Node Setup
FROM node:24-alpine AS base
WORKDIR /app

# Frontend
FROM base AS server-dev
COPY . .
RUN npm install
EXPOSE 5000
CMD [ "npm", "run", "dev" ]