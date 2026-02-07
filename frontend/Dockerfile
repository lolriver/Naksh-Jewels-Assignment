# Stage 1: Build the React application
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Serve the application
# We use a simple Node server or Nginx. Here we'll use a lightweight static server
# strictly to avoid Nginx configuration complexity for this assessment, 
# but Nginx is also standard. Let's stick to 'serve' for simplicity and React-specific handling.

FROM node:18-alpine

WORKDIR /app

RUN npm install -g serve

# Copy built assets from previous stage
COPY --from=build /app/dist ./dist

# Expose port
EXPOSE 3000

# Start server
CMD ["serve", "-s", "dist", "-l", "3000"]
