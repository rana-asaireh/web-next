FROM node:20.15.1 AS build

WORKDIR /application

# Read NPM_TOKEN securely from Docker BuildKit secret file
RUN --mount=type=secret,id=npm_token \
    mkdir -p ~/.npm && \
    echo "@bloovo:registry=https://npm.pkg.github.com/" > ~/.npmrc && \
    echo "//npm.pkg.github.com/:_authToken=$(cat /run/secrets/npm_token)" >> ~/.npmrc

COPY package*.json ./
RUN npm install && rm ~/.npmrc


COPY . ./
RUN npm run lint 
# RUN npm run test 
RUN npm run build 

RUN npm run experimental

FROM node:18.20.2-slim AS Production

RUN echo "deb http://archive.debian.org/debian stretch main contrib non-free" > /etc/apt/sources.list
RUN apt-get update &&\
    apt-get install -y gettext vim

WORKDIR /application

COPY --from=build /application/.env.production ./
COPY --from=build /application/next.config.mjs ./
COPY --from=build /application/public ./public
COPY --from=build /application/.next ./.next
COPY --from=build /application/node_modules ./node_modules
COPY --from=build /application/synced-translations-payload.json ./
