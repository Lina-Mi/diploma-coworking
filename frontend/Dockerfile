FROM node:18 AS build
WORKDIR /usr/src/app
COPY . .
RUN npm i
RUN npm run build

FROM nginx:alpine
COPY --from=build /usr/src/app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80