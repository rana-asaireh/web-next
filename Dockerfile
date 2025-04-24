FROM node:20.15.1 AS build

WORKDIR /application

COPY package*.json ./

RUN npm install 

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
