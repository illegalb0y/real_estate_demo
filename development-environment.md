# Настройка окружения разработки для B2C-агрегатора новостроек

В этом документе описаны шаги по настройке окружения разработки для B2C-агрегатора новостроек. Окружение включает в себя Next.js, Node.js, PostgreSQL и Prisma ORM.

## Требования к системе

- Node.js 18.x или выше
- PostgreSQL 14.x или выше
- npm 8.x или выше (или yarn 1.22.x или выше)
- Git

## Установка Node.js и npm

### Windows

1. Скачайте установщик Node.js с [официального сайта](https://nodejs.org/)
2. Запустите установщик и следуйте инструкциям
3. Проверьте установку:
   ```bash
   node --version
   npm --version
   ```

### macOS

1. Используйте Homebrew:
   ```bash
   brew install node
   ```
2. Проверьте установку:
   ```bash
   node --version
   npm --version
   ```

### Linux (Ubuntu/Debian)

1. Установите Node.js и npm:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
2. Проверьте установку:
   ```bash
   node --version
   npm --version
   ```

## Установка PostgreSQL

### Windows

1. Скачайте установщик PostgreSQL с [официального сайта](https://www.postgresql.org/download/windows/)
2. Запустите установщик и следуйте инструкциям
3. Запомните пароль для пользователя postgres
4. Проверьте установку:
   ```bash
   psql --version
   ```

### macOS

1. Используйте Homebrew:
   ```bash
   brew install postgresql@14
   brew services start postgresql@14
   ```
2. Проверьте установку:
   ```bash
   psql --version
   ```

### Linux (Ubuntu/Debian)

1. Установите PostgreSQL:
   ```bash
   sudo apt-get update
   sudo apt-get install postgresql-14 postgresql-contrib
   ```
2. Проверьте установку:
   ```bash
   psql --version
   ```

## Создание базы данных

1. Войдите в PostgreSQL:
   ```bash
   # Windows
   psql -U postgres
   
   # macOS/Linux
   sudo -u postgres psql
   ```

2. Создайте базу данных и пользователя:
   ```sql
   CREATE DATABASE realestate;
   CREATE USER realestate_user WITH ENCRYPTED PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE realestate TO realestate_user;
   ```

3. Выйдите из PostgreSQL:
   ```sql
   \q
   ```

## Настройка проекта Next.js

1. Создайте новый проект Next.js:
   ```bash
   npx create-next-app@latest realestate --typescript --eslint --app --src-dir --import-alias "@/*"
   cd realestate
   ```

2. Установите необходимые зависимости:
   ```bash
   npm install @prisma/client leaflet react-leaflet tailwindcss postcss autoprefixer
   npm install -D prisma typescript @types/node @types/react @types/react-dom @types/leaflet eslint eslint-config-next jest @testing-library/react @testing-library/jest-dom
   ```

3. Инициализируйте Prisma:
   ```bash
   npx prisma init
   ```

4. Настройте Tailwind CSS:
   ```bash
   npx tailwindcss init -p
   ```

5. Обновите файл `tailwind.config.js`:
   ```javascript
   /** @type {import('tailwindcss').Config} */
   module.exports = {
     content: [
       './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
       './src/components/**/*.{js,ts,jsx,tsx,mdx}',
       './src/app/**/*.{js,ts,jsx,tsx,mdx}',
     ],
     theme: {
       extend: {
         colors: {
           primary: {
             50: '#f0f9ff',
             100: '#e0f2fe',
             200: '#bae6fd',
             300: '#7dd3fc',
             400: '#38bdf8',
             500: '#0ea5e9',
             600: '#0284c7',
             700: '#0369a1',
             800: '#075985',
             900: '#0c4a6e',
             950: '#082f49',
           },
           secondary: {
             50: '#f8fafc',
             100: '#f1f5f9',
             200: '#e2e8f0',
             300: '#cbd5e1',
             400: '#94a3b8',
             500: '#64748b',
             600: '#475569',
             700: '#334155',
             800: '#1e293b',
             900: '#0f172a',
             950: '#020617',
           },
         },
       },
     },
     plugins: [],
   }
   ```

6. Обновите файл `src/app/globals.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   
   :root {
     --foreground-rgb: 0, 0, 0;
     --background-rgb: 255, 255, 255;
   }
   
   @media (prefers-color-scheme: dark) {
     :root {
       --foreground-rgb: 255, 255, 255;
       --background-rgb: 10, 10, 10;
     }
   }
   
   body {
     color: rgb(var(--foreground-rgb));
     background: rgb(var(--background-rgb));
   }
   
   @layer components {
     .btn-primary {
       @apply bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-md transition-colors;
     }
     
     .btn-secondary {
       @apply bg-secondary-200 hover:bg-secondary-300 text-secondary-800 font-semibold py-2 px-4 rounded-md transition-colors;
     }
     
     .input-field {
       @apply border border-secondary-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent;
     }
     
     .card {
       @apply bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden;
     }
   }
   ```

## Настройка Prisma

1. Создайте файл `.env` в корне проекта:
   ```
   DATABASE_URL="postgresql://realestate_user:your_password@localhost:5432/realestate?schema=public"
   ```

2. Замените содержимое файла `prisma/schema.prisma` на схему из документа `database-schema.md`

3. Создайте миграцию и примените ее:
   ```bash
   npx prisma migrate dev --name init
   ```

4. Сгенерируйте клиент Prisma:
   ```bash
   npx prisma generate
   ```

## Настройка ESLint и Prettier

1. Создайте файл `.prettierrc` в корне проекта:
   ```json
   {
     "semi": true,
     "trailingComma": "es5",
     "singleQuote": true,
     "printWidth": 100,
     "tabWidth": 2
   }
   ```

2. Обновите файл `.eslintrc.json`:
   ```json
   {
     "extends": [
       "next/core-web-vitals",
       "eslint:recommended",
       "plugin:@typescript-eslint/recommended"
     ],
     "rules": {
       "no-unused-vars": "warn",
       "@typescript-eslint/no-unused-vars": "warn",
       "no-console": "warn"
     }
   }
   ```

## Настройка Jest

1. Создайте файл `jest.config.js` в корне проекта:
   ```javascript
   const nextJest = require('next/jest');

   const createJestConfig = nextJest({
     dir: './',
   });

   const customJestConfig = {
     setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
     testEnvironment: 'jest-environment-jsdom',
     moduleNameMapper: {
       '^@/(.*)$': '<rootDir>/src/$1',
     },
   };

   module.exports = createJestConfig(customJestConfig);
   ```

2. Создайте файл `jest.setup.js` в корне проекта:
   ```javascript
   import '@testing-library/jest-dom';
   ```

3. Добавьте скрипты в `package.json`:
   ```json
   "scripts": {
     "dev": "next dev",
     "build": "next build",
     "start": "next start",
     "lint": "next lint",
     "test": "jest",
     "test:watch": "jest --watch"
   }
   ```

## Настройка Leaflet

1. Создайте файл `src/components/map/Map.tsx`:
   ```tsx
   'use client';

   import { useEffect, useState } from 'react';
   import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
   import L from 'leaflet';
   import 'leaflet/dist/leaflet.css';

   // Fix for Leaflet marker icons
   useEffect(() => {
     delete L.Icon.Default.prototype._getIconUrl;
     L.Icon.Default.mergeOptions({
       iconRetinaUrl: '/images/marker-icon-2x.png',
       iconUrl: '/images/marker-icon.png',
       shadowUrl: '/images/marker-shadow.png',
     });
   }, []);

   interface MapProps {
     center: [number, number];
     zoom: number;
     markers?: Array<{
       id: number;
       position: [number, number];
       title: string;
       popup?: string;
     }>;
   }

   export default function Map({ center, zoom, markers = [] }: MapProps) {
     const [isMounted, setIsMounted] = useState(false);

     useEffect(() => {
       setIsMounted(true);
     }, []);

     if (!isMounted) {
       return null;
     }

     return (
       <MapContainer
         center={center}
         zoom={zoom}
         style={{ height: '100%', width: '100%', minHeight: '400px' }}
       >
         <TileLayer
           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
         />
         {markers.map((marker) => (
           <Marker key={marker.id} position={marker.position}>
             <Popup>{marker.popup || marker.title}</Popup>
           </Marker>
         ))}
       </MapContainer>
     );
   }
   ```

2. Создайте директории для маркеров Leaflet:
   ```bash
   mkdir -p public/images
   ```

3. Скачайте маркеры Leaflet и поместите их в директорию `public/images`:
   - marker-icon.png
   - marker-icon-2x.png
   - marker-shadow.png

## Структура проекта

После настройки окружения разработки структура проекта должна выглядеть следующим образом:

```
realestate/
├── .env
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── jest.config.js
├── jest.setup.js
├── next.config.js
├── package.json
├── postcss.config.js
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
│   ├── images/
│   │   ├── marker-icon.png
│   │   ├── marker-icon-2x.png
│   │   └── marker-shadow.png
│   └── ...
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── projects/
│   │   │   ├── listings/
│   │   │   ├── developers/
│   │   │   ├── suggest/
│   │   │   ├── leads/
│   │   │   ├── favorites/
│   │   │   ├── admin/
│   │   │   └── health/
│   │   ├── admin/
│   │   ├── projects/
│   │   │   └── [id]/
│   │   ├── listings/
│   │   │   └── [id]/
│   │   ├── thanks/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── map/
│   │   │   └── Map.tsx
│   │   ├── search/
│   │   ├── filters/
│   │   ├── project/
│   │   ├── listing/
│   │   ├── admin/
│   │   └── layout/
│   └── lib/
│       ├── prisma/
│       ├── search/
│       ├── map/
│       └── utils/
├── tailwind.config.js
└── tsconfig.json
```

## Запуск проекта

1. Запустите сервер разработки:
   ```bash
   npm run dev
   ```

2. Откройте [http://localhost:3000](http://localhost:3000) в браузере

## Дополнительные инструменты

### Prisma Studio

Prisma Studio - это визуальный редактор для базы данных, который позволяет просматривать и редактировать данные.

```bash
npx prisma studio
```

Откройте [http://localhost:5555](http://localhost:5555) в браузере.

### Генерация тестовых данных

Для генерации тестовых данных можно использовать скрипт, который будет создан в рамках реализации системы импорта данных.

## Заключение

Данная настройка окружения разработки обеспечивает все необходимые инструменты для разработки B2C-агрегатора новостроек. Окружение включает в себя Next.js, Node.js, PostgreSQL, Prisma ORM, Tailwind CSS, ESLint, Prettier, Jest и Leaflet.