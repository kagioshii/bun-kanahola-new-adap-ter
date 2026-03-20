FROM oven/bun:1

# Create app directory
WORKDIR /app

# Install dependencies first (for better caching)
COPY package.json bun.lock* ./
RUN bun install --production

# Bundle app source
COPY . .

# Environment defaults
ENV PORT=8000
ENV NODE_ENV=production

# Expose the port Koyeb will use
EXPOSE $PORT

# Start the server
CMD ["bun", "run", "src/index.ts"]
