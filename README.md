# Blogs---Laravel-React.js

Блог с комментариями — тестовое задание b2b.polis.online

Простой блог: REST API на Laravel, фронтенд на React, контейнеризация (Laravel + MySQL + Nginx).

## Структура проекта

- **backend/** — Laravel 11 API (статьи и комментарии)
- **frontend/** — React (Vite) SPA
- **docker/** — конфигурация Nginx для Docker

## Требования

- PHP 8.2+, Composer (для локального запуска без Docker)
- **Node.js 18+** (для фронтенда; Vite 5 не поддерживает Node 15 и ниже)
- Docker и Docker Compose (для контейнеров)

> **Если при `npm install` или `npm run dev` появляются ошибки про «Unsupported engine» или «Invalid regular expression flags»** — обновите Node до 18 или 20 (LTS). Например, через [nvm](https://github.com/nvm-sh/nvm): `nvm install 20 && nvm use 20`, или скачайте установщик с [nodejs.org](https://nodejs.org/).

## Быстрый старт (Docker + фронтенд, без ошибок)

1. Клонируйте репозиторий и перейдите в каталог проекта:
   ```bash
   git clone <repo-url>
   cd test-task
   ```

2. Подготовьте backend `.env` **под Docker**:
   ```bash
   cp backend/.env.example backend/.env
   ```
   Откройте `backend/.env` и убедитесь, что блок БД выглядит **именно так**:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=mysql
   DB_PORT=3306
   DB_DATABASE=blog
   DB_USERNAME=blog
   DB_PASSWORD=secret
   ```
   > Частая ошибка: оставить `DB_HOST=127.0.0.1` и `DB_USERNAME=root` — тогда в Docker будет `SQLSTATE[HY000] [2002] Connection refused`.

3. Поднимите контейнеры:
   ```bash
   docker compose up -d --build
   ```

4. Выполните инициализацию Laravel внутри контейнера приложения:
   ```bash
   docker compose exec app php artisan key:generate
   docker compose exec app php artisan migrate --force
   docker compose exec app php artisan db:seed --force
   ```

5. Проверьте API:
   - Список статей: `http://localhost:8000/api/articles`
   - Одна статья: `http://localhost:8000/api/articles/1`

6. Подготовьте и запустите фронтенд:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Фронтенд по умолчанию обращается к API на `http://localhost:8000` (см. `frontend/vite.config.js`).
   Откройте в браузере: **http://localhost:5173**

## Запуск через Docker

1. Клонируйте репозиторий и перейдите в каталог проекта.

2. Подготовьте backend:
   ```bash
   cp backend/.env.example backend/.env
   ```
   В `backend/.env` для Docker задайте:
   ```
   DB_HOST=mysql
   DB_DATABASE=blog
   DB_USERNAME=blog
   DB_PASSWORD=secret
   ```

3. Запустите контейнеры:
   ```bash
   docker compose up -d --build
   ```

4. Выполните миграции и сидер (внутри контейнера приложения):
   ```bash
   docker compose exec app php artisan key:generate
   docker compose exec app php artisan migrate --force
   docker compose exec app php artisan db:seed --force
   ```

5. API доступно по адресу: **http://localhost:8000**
   - Список статей: `GET http://localhost:8000/api/articles`
   - Одна статья: `GET http://localhost:8000/api/articles/{id}`
   - Создание статьи: `POST http://localhost:8000/api/articles`
   - Добавление комментария: `POST http://localhost:8000/api/articles/{id}/comments`

## Запуск фронтенда (React)

Фронтенд обращается к API через прокси (см. `frontend/vite.config.js`).

1. Установите зависимости и запустите dev-сервер:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. Откройте в браузере: **http://localhost:5173**

Если API работает не на `localhost:8000`, измените в `frontend/vite.config.js` в `server.proxy['/api'].target` нужный URL.

## Запуск без Docker (только backend)

1. Установите зависимости Laravel:
   ```bash
   cd backend
   composer install
   ```

2. Настройте окружение:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   В `.env` укажите параметры MySQL (или используйте SQLite).

3. Миграции и сидер:
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

4. Запуск встроенного сервера:
   ```bash
   php artisan serve
   ```
   API: **http://localhost:8000**

## API

| Метод | URL | Описание |
|-------|-----|----------|
| GET | /api/articles | Список статей (id, title, content, created_at) |
| GET | /api/articles/{id} | Одна статья с комментариями |
| POST | /api/articles | Создание статьи (body: title, content) |
| POST | /api/articles/{id}/comments | Добавление комментария (body: author_name, content) |

Авторизация для этих эндпоинтов не требуется.

## Модели и миграции

- **Article**: id, title, content, created_at, updated_at
- **Comment**: id, article_id, author_name, content, created_at, updated_at

Сидер создаёт 5 тестовых статей.

## Типичные ошибки и быстрые решения

- **`SQLSTATE[HY000] [2002] Connection refused (Connection: mysql, ...)`**
  - Проверьте `backend/.env`:
    - `DB_HOST=mysql`
    - `DB_USERNAME=blog`
    - `DB_PASSWORD=secret`
  - Перезапустите Docker:
    ```bash
    docker compose down
    docker compose up -d --build
    ```
  - При необходимости выполните миграции:
    ```bash
    docker compose exec app php artisan migrate --force
    docker compose exec app php artisan db:seed --force
    ```

- **Ошибки npm про `Unsupported engine` / `Invalid regular expression flags`**
  - Установите Node.js 18 или 20 (LTS) и выполните:
    ```bash
    cd frontend
    rm -rf node_modules package-lock.json
    npm install
    npm run dev
    ```

## Стек

- Backend: Laravel 11, PHP 8.2, MySQL 8
- Frontend: React 18, React Router, Vite
- Docker: PHP-FPM, Nginx, MySQL 8
