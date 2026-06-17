FROM composer:2 AS composer
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --prefer-dist

FROM php:8.3-fpm-alpine
COPY --from=composer /app/vendor /var/www/vendor
COPY public/contact.php /var/www/html/contact.php
