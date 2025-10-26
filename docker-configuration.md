# Docker-конфигурация для B2C-агрегатора новостроек

В этом документе описана Docker-конфигурация для контейнеризации B2C-агрегатора новостроек. Конфигурация включает в себя Dockerfile для приложения Next.js и docker-compose.yml для оркестрации контейнеров.

## Структура Docker-конфигурации

```
realestate/
├── docker/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .dockerignore
│   └── postgres/
│       └── init.sql
```

## Dockerfile

Dockerfile определяет, как будет собираться и запускаться контейнер с приложением Next.js.

```dockerfile
# Базовый образ
FROM node:18-alpine AS base

# Установка зависимостей для сборки
FROM base AS deps
WORKDIR /app

# Копирование файлов package.json и package-lock.json
COPY package.json package-lock.json* ./

# Установка зависимостей
RUN npm ci

# Сборка приложения
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Генерация Prisma клиента
RUN npx prisma generate

# Сборка приложения
RUN npm run build

# Продакшн образ
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

# Создание пользователя nextjs
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Копирование необходимых файлов
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma

# Установка только production зависимостей
COPY --from=builder /app/package.json ./package.json
RUN npm ci --only=production

# Копирование сборки приложения
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Переключение на пользователя nextjs
USER nextjs

# Открытие порта
EXPOSE 3000

# Запуск приложения
CMD ["node", "server.js"]
```

## docker-compose.yml

docker-compose.yml определяет, как будут запускаться и взаимодействовать контейнеры.

```yaml
version: '3.8'

services:
  app:
    build:
      context: ..
      dockerfile: docker/Dockerfile
    restart: always
    ports:
      - "3000:3000"
    depends_on:
      - db
    environment:
      - DATABASE_URL=postgresql://realestate_user:your_password@db:5432/realestate?schema=public
      - NODE_ENV=production
    networks:
      - realestate-network

  db:
    image: postgres:14-alpine
    restart: always
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=realestate_user
      - POSTGRES_PASSWORD=your_password
      - POSTGRES_DB=realestate
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - realestate-network

networks:
  realestate-network:
    driver: bridge

volumes:
  postgres-data:
```

## .dockerignore

.dockerignore определяет, какие файлы и директории не будут копироваться в Docker-образ.

```
node_modules
.next
.git
.github
.vscode
.env
.env.local
.env.development
.env.test
.env.production
README.md
```

## init.sql

init.sql содержит SQL-скрипт для инициализации базы данных.

```sql
-- Создание расширения для полнотекстового поиска
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Создание расширения для геопространственного поиска
CREATE EXTENSION IF NOT EXISTS postgis;

-- Предоставление прав пользователю
GRANT ALL PRIVILEGES ON DATABASE realestate TO realestate_user;
```

## Настройка Next.js для Docker

Для корректной работы Next.js в Docker необходимо обновить файл `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'bcrypt'],
  },
}

module.exports = nextConfig
```

## Запуск с использованием Docker Compose

1. Сборка и запуск контейнеров:
   ```bash
   cd docker
   docker-compose up -d
   ```

2. Применение миграций Prisma:
   ```bash
   docker-compose exec app npx prisma migrate deploy
   ```

3. Проверка работоспособности:
   ```bash
   docker-compose ps
   ```

4. Остановка контейнеров:
   ```bash
   docker-compose down
   ```

## Запуск с использованием Docker Compose для разработки

Для разработки можно использовать отдельный файл `docker-compose.dev.yml`:

```yaml
version: '3.8'

services:
  app:
    build:
      context: ..
      dockerfile: docker/Dockerfile.dev
    restart: always
    ports:
      - "3000:3000"
    depends_on:
      - db
    environment:
      - DATABASE_URL=postgresql://realestate_user:your_password@db:5432/realestate?schema=public
      - NODE_ENV=development
    volumes:
      - ..:/app
      - /app/node_modules
      - /app/.next
    networks:
      - realestate-network

  db:
    image: postgres:14-alpine
    restart: always
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=realestate_user
      - POSTGRES_PASSWORD=your_password
      - POSTGRES_DB=realestate
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - realestate-network

networks:
  realestate-network:
    driver: bridge

volumes:
  postgres-data:
```

И соответствующий `Dockerfile.dev`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm ci

COPY . .

RUN npx prisma generate

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

Запуск для разработки:
```bash
cd docker
docker-compose -f docker-compose.dev.yml up -d
```

## Масштабирование

Для масштабирования приложения можно использовать Docker Swarm или Kubernetes. Ниже приведен пример конфигурации для Docker Swarm:

```yaml
version: '3.8'

services:
  app:
    image: realestate-app:latest
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
    ports:
      - "3000:3000"
    depends_on:
      - db
    environment:
      - DATABASE_URL=postgresql://realestate_user:your_password@db:5432/realestate?schema=public
      - NODE_ENV=production
    networks:
      - realestate-network

  db:
    image: postgres:14-alpine
    deploy:
      replicas: 1
      placement:
        constraints: [node.role == manager]
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=realestate_user
      - POSTGRES_PASSWORD=your_password
      - POSTGRES_DB=realestate
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    networks:
      - realestate-network

networks:
  realestate-network:
    driver: overlay

volumes:
  postgres-data:
```

## Безопасность

Для обеспечения безопасности контейнеров рекомендуется:

1. Использовать непривилегированного пользователя в контейнере (как показано в Dockerfile)
2. Не хранить секреты в Dockerfile или docker-compose.yml
3. Использовать Docker Secrets или Kubernetes Secrets для хранения секретов
4. Регулярно обновлять базовые образы
5. Сканировать образы на наличие уязвимостей

## CI/CD

Для непрерывной интеграции и доставки можно использовать GitHub Actions или GitLab CI/CD. Ниже приведен пример конфигурации для GitHub Actions:

```yaml
name: CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Set up Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Generate Prisma client
      run: npx prisma generate

    - name: Run linter
      run: npm run lint

    - name: Run tests
      run: npm test

    - name: Build
      run: npm run build

    - name: Build and push Docker image
      if: github.event_name == 'push' && github.ref == 'refs/heads/main'
      uses: docker/build-push-action@v4
      with:
        context: .
        file: ./docker/Dockerfile
        push: true
        tags: realestate-app:latest
```

## Заключение

Данная Docker-конфигурация обеспечивает контейнеризацию B2C-агрегатора новостроек, что позволяет легко развертывать и масштабировать приложение в различных окружениях. Конфигурация включает в себя Dockerfile для приложения Next.js и docker-compose.yml для оркестрации контейнеров.