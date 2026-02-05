#!/bin/sh
set -e

# Install dependencies if vendor is missing or empty
if [ ! -f /var/www/vendor/autoload.php ]; then
  composer install --no-dev --optimize-autoloader --no-interaction
fi

# Run migrations (optional, can be run manually)
php artisan migrate --force 2>/dev/null || true

exec php-fpm
