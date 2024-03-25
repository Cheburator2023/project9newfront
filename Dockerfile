FROM node:15.14-alpine as build-deps

WORKDIR /usr/src/app
COPY package.json ./

RUN npm i --force
COPY . ./
ENV REACT_APP_UI_BACKEND_URL=http://10.129.0.31:9012
ENV REACT_APP_KEYCLOAK_URL=http://10.129.0.41:8080
RUN npm run build

FROM nginx:1.12-alpine
COPY --from=build-deps /usr/src/app/build /usr/share/nginx/html
#COPY --from=build-deps /usr/src/app/template /usr/share/nginx/html/template
COPY default.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
