# Dev, build and prerender image. Nothing runs on the host.
# CI (GitHub Actions) still builds with plain Node; this mirrors it locally.
FROM node:22-bookworm-slim

# Puppeteer ships no Chrome for Linux arm64, so use Debian's Chromium
# for the prerender step on every architecture.
RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium fonts-liberation ca-certificates \
 && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
