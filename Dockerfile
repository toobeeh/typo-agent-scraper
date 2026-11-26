
FROM node:slim AS app

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Build the application
RUN npm run build

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "dist/index.js"]
