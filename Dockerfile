FROM node:20 AS build

WORKDIR /application
ENV NODE_OPTIONS=--max-old-space-size=4096

# Copy package files and install deps with npm token from BuildKit secret
COPY package*.json ./

RUN --mount=type=secret,id=npm_token \
    --mount=type=cache,target=/root/.npm \
    echo "@bloovo:registry=https://npm.pkg.github.com/" > ~/.npmrc && \
    echo "//npm.pkg.github.com/:_authToken=$(cat /run/secrets/npm_token)" >> ~/.npmrc && \
    npm install && \
    rm -f ~/.npmrc

COPY . ./

ENV NODE_OPTIONS=--max-old-space-size=8192

RUN npm run build && \
    rm -rf .next/cache .next/trace

# ── Runtime stage ────────────────────────────────────────────────────────────
FROM platformatic/node-caged:25-slim AS production

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /application

# Standalone output: server.js + minimal node_modules + .next
COPY --from=build /application/.next/standalone ./
COPY --from=build /application/.next/static ./.next/static
COPY --from=build /application/public ./public
COPY --from=build /application/.env.production ./
COPY --from=build /application/synced-translations-payload.json ./

CMD ["node", "server.js"]
