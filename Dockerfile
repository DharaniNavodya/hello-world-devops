# Stage 1: Build the TypeScript application
FROM node:22-alpine AS builder
WORKDIR /app
# Copy package files
COPY package*.json ./
# Install all dependencies
RUN npm ci
# Copy TypeScript configuration and source code
COPY tsconfig.json ./
COPY src ./src
# Compile TypeScript into JavaScript
RUN npm run build


# Stage 2: Create the production image
FROM node:22-alpine AS production
WORKDIR /app
# Copy package files
COPY package*.json ./
# Install only production dependencies
RUN npm ci --omit=dev && npm cache clean --force
# Copy compiled JavaScript from the builder stage
COPY --from=builder /app/dist ./dist
# Application port
EXPOSE 3000
# Start the application
CMD ["node", "dist/server.js"]
