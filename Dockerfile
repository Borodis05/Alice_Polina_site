FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY my-first-site/ /usr/share/nginx/html/

EXPOSE 80
