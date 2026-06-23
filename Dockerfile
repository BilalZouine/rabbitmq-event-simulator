# Use official Node.js image
FROM node:22-alpine

# Create app directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy application source
COPY . .

# Expose application port
EXPOSE 8765

# Start application
CMD ["npm", "start"]