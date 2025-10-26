# Базовая структура проекта Next.js для B2C-агрегатора новостроек

В этом документе описана базовая структура проекта Next.js для B2C-агрегатора новостроек. Структура проекта организована в соответствии с рекомендациями Next.js и лучшими практиками разработки.

## Общая структура проекта

```
realestate/
├── src/                      # Исходный код приложения
│   ├── app/                  # App Router структура
│   ├── components/           # React компоненты
│   ├── lib/                  # Утилиты и хелперы
│   └── types/                # TypeScript типы
├── prisma/                   # Prisma ORM
├── public/                   # Статические файлы
├── docker/                   # Docker конфигурация
├── tests/                    # Тесты
└── ...                       # Конфигурационные файлы
```

## Структура директории `src/app`

Директория `src/app` содержит структуру приложения на основе App Router в Next.js 14.

```
src/app/
├── api/                      # API Routes
│   ├── projects/             # API для проектов
│   │   ├── route.ts          # GET /api/projects
│   │   └── [id]/             
│   │       └── route.ts      # GET /api/projects/:id
│   ├── listings/             # API для квартир
│   │   ├── route.ts          # GET /api/listings
│   │   └── [id]/             
│   │       └── route.ts      # GET /api/listings/:id
│   ├── developers/           # API для застройщиков
│   │   ├── route.ts          # GET /api/developers
│   │   └── [id]/             
│   │       └── route.ts      # GET /api/developers/:id
│   ├── suggest/              # API для автодополнения
│   │   └── route.ts          # GET /api/suggest
│   ├── leads/                # API для заявок
│   │   └── route.ts          # POST /api/leads
│   ├── favorites/            # API для избранного
│   │   ├── route.ts          # GET, POST /api/favorites
│   │   └── [id]/             
│   │       └── route.ts      # DELETE /api/favorites/:id
│   ├── admin/                # Административные API
│   │   ├── import/           
│   │   │   ├── route.ts      # POST /api/admin/import
│   │   │   └── status/       
│   │   │       └── route.ts  # GET /api/admin/import/status
│   │   └── leads/            
│   │       └── route.ts      # GET /api/admin/leads
│   └── health/               # API для проверки работоспособности
│       └── route.ts          # GET /api/health
├── admin/                    # Административная панель
│   ├── page.tsx              # Главная страница админки
│   ├── layout.tsx            # Layout для админки
│   ├── import/               # Страница импорта данных
│   │   └── page.tsx          
│   └── leads/                # Страница управления заявками
│       └── page.tsx          
├── projects/                 # Страница каталога проектов
│   ├── page.tsx              # Страница списка проектов
│   ├── layout.tsx            # Layout для проектов
│   └── [id]/                 # Страница проекта
│       └── page.tsx          
├── listings/                 # Страница каталога квартир
│   ├── page.tsx              # Страница списка квартир
│   ├── layout.tsx            # Layout для квартир
│   └── [id]/                 # Страница квартиры
│       └── page.tsx          
├── thanks/                   # Страница благодарности
│   └── page.tsx              
├── favicon.ico               # Favicon
├── globals.css               # Глобальные стили
├── layout.tsx                # Корневой layout
└── page.tsx                  # Главная страница
```

## Структура директории `src/components`

Директория `src/components` содержит React компоненты, организованные по функциональности.

```
src/components/
├── ui/                       # UI компоненты
│   ├── Button.tsx            # Кнопка
│   ├── Card.tsx              # Карточка
│   ├── Input.tsx             # Поле ввода
│   ├── Select.tsx            # Выпадающий список
│   ├── Checkbox.tsx          # Чекбокс
│   ├── RadioGroup.tsx        # Группа радиокнопок
│   ├── Modal.tsx             # Модальное окно
│   ├── Pagination.tsx        # Пагинация
│   ├── Spinner.tsx           # Спиннер загрузки
│   └── ...                   
├── map/                      # Компоненты карты
│   ├── Map.tsx               # Основной компонент карты
│   ├── Marker.tsx            # Маркер на карте
│   ├── Cluster.tsx           # Кластер маркеров
│   └── ...                   
├── search/                   # Компоненты поиска
│   ├── SearchBar.tsx         # Поисковая строка
│   ├── Autocomplete.tsx      # Автодополнение
│   └── ...                   
├── filters/                  # Компоненты фильтров
│   ├── FilterPanel.tsx       # Панель фильтров
│   ├── PriceFilter.tsx       # Фильтр по цене
│   ├── RoomsFilter.tsx       # Фильтр по комнатам
│   ├── AreaFilter.tsx        # Фильтр по площади
│   └── ...                   
├── project/                  # Компоненты проекта
│   ├── ProjectCard.tsx       # Карточка проекта
│   ├── ProjectDetail.tsx     # Детали проекта
│   ├── ProjectGallery.tsx    # Галерея проекта
│   └── ...                   
├── listing/                  # Компоненты квартиры
│   ├── ListingCard.tsx       # Карточка квартиры
│   ├── ListingDetail.tsx     # Детали квартиры
│   ├── ListingLayout.tsx     # Планировка квартиры
│   └── ...                   
├── admin/                    # Компоненты админки
│   ├── ImportForm.tsx        # Форма импорта данных
│   ├── ImportLog.tsx         # Лог импорта
│   ├── LeadsList.tsx         # Список заявок
│   └── ...                   
└── layout/                   # Компоненты layout
    ├── Header.tsx            # Шапка сайта
    ├── Footer.tsx            # Подвал сайта
    ├── Sidebar.tsx           # Боковая панель
    └── ...                   
```

## Структура директории `src/lib`

Директория `src/lib` содержит утилиты и хелперы для работы с данными и API.

```
src/lib/
├── prisma/                   # Prisma клиент
│   └── index.ts              # Экспорт Prisma клиента
├── search/                   # Логика поиска
│   ├── index.ts              # Экспорт функций поиска
│   ├── textSearch.ts         # Полнотекстовый поиск
│   ├── geoSearch.ts          # Геопространственный поиск
│   └── ...                   
├── map/                      # Логика карты
│   ├── index.ts              # Экспорт функций карты
│   ├── clustering.ts         # Кластеризация маркеров
│   └── ...                   
├── import/                   # Логика импорта данных
│   ├── index.ts              # Экспорт функций импорта
│   ├── csvParser.ts          # Парсер CSV
│   ├── jsonParser.ts         # Парсер JSON
│   └── ...                   
└── utils/                    # Общие утилиты
    ├── index.ts              # Экспорт утилит
    ├── formatters.ts         # Форматирование данных
    ├── validators.ts         # Валидация данных
    ├── storage.ts            # Работа с localStorage
    └── ...                   
```

## Структура директории `src/types`

Директория `src/types` содержит TypeScript типы для проекта.

```
src/types/
├── index.ts                  # Экспорт типов
├── project.ts                # Типы для проектов
├── listing.ts                # Типы для квартир
├── developer.ts              # Типы для застройщиков
├── lead.ts                   # Типы для заявок
├── favorite.ts               # Типы для избранного
├── api.ts                    # Типы для API
└── ...                       
```

## Структура директории `prisma`

Директория `prisma` содержит схему базы данных и миграции.

```
prisma/
├── schema.prisma             # Схема базы данных
└── migrations/               # Миграции
    ├── 20251024000000_init/  # Первая миграция
    │   └── migration.sql     
    └── ...                   
```

## Структура директории `public`

Директория `public` содержит статические файлы.

```
public/
├── images/                   # Изображения
│   ├── logo.svg              # Логотип
│   ├── marker-icon.png       # Иконка маркера для Leaflet
│   ├── marker-icon-2x.png    # Иконка маркера для Leaflet (2x)
│   ├── marker-shadow.png     # Тень маркера для Leaflet
│   └── ...                   
├── icons/                    # Иконки
│   ├── favicon.ico           # Favicon
│   └── ...                   
└── data/                     # Демо-данные
    ├── developers.json       # Данные о застройщиках
    ├── projects.json         # Данные о проектах
    ├── buildings.json        # Данные о зданиях
    ├── listings.json         # Данные о квартирах
    └── ...                   
```

## Структура директории `docker`

Директория `docker` содержит Docker конфигурацию.

```
docker/
├── Dockerfile                # Dockerfile для продакшн
├── Dockerfile.dev            # Dockerfile для разработки
├── docker-compose.yml        # Docker Compose для продакшн
├── docker-compose.dev.yml    # Docker Compose для разработки
├── .dockerignore             # Игнорируемые файлы для Docker
└── postgres/                 # Конфигурация PostgreSQL
    └── init.sql              # Инициализация базы данных
```

## Структура директории `tests`

Директория `tests` содержит тесты для проекта.

```
tests/
├── api/                      # API тесты
│   ├── projects.test.ts      # Тесты для API проектов
│   ├── listings.test.ts      # Тесты для API квартир
│   └── ...                   
└── e2e/                      # E2E тесты
    ├── search.test.ts        # Тесты для поиска
    ├── filters.test.ts       # Тесты для фильтров
    └── ...                   
```

## Конфигурационные файлы

Корневая директория проекта содержит различные конфигурационные файлы.

```
.env                          # Переменные окружения
.env.example                  # Пример переменных окружения
.eslintrc.json                # Конфигурация ESLint
.prettierrc                   # Конфигурация Prettier
.gitignore                    # Игнорируемые файлы для Git
jest.config.js                # Конфигурация Jest
jest.setup.js                 # Настройка Jest
next.config.js                # Конфигурация Next.js
package.json                  # Зависимости и скрипты
postcss.config.js             # Конфигурация PostCSS
tailwind.config.js            # Конфигурация Tailwind CSS
tsconfig.json                 # Конфигурация TypeScript
README.md                     # Документация
```

## Ключевые файлы и их содержимое

### `src/app/layout.tsx`

Корневой layout для всего приложения.

```tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
  title: 'Агрегатор новостроек',
  description: 'B2C-агрегатор новостроек с интуитивной навигацией, удобным поиском и современным интерфейсом',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
```

### `src/app/page.tsx`

Главная страница приложения.

```tsx
import SearchBar from '@/components/search/SearchBar';
import ExpressFilters from '@/components/filters/ExpressFilters';
import Map from '@/components/map/Map';
import FeaturedProjects from '@/components/project/FeaturedProjects';

export default async function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Найдите идеальную квартиру в новостройке</h1>
        <SearchBar />
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Быстрый поиск</h2>
        <ExpressFilters />
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Карта новостроек</h2>
        <div className="h-96">
          <Map center={[55.755826, 37.6173]} zoom={10} />
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Премиальные проекты</h2>
        <FeaturedProjects />
      </section>
    </div>
  );
}
```

### `src/lib/prisma/index.ts`

Экспорт Prisma клиента для использования в приложении.

```typescript
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
```

### `src/app/api/projects/route.ts`

API для получения списка проектов.

```typescript
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { buildProjectsQuery } from '@/lib/search';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const limit = parseInt(searchParams.get('limit') || '20');
    const cursor = searchParams.get('cursor');
    const developerId = searchParams.get('developerId') ? parseInt(searchParams.get('developerId')!) : undefined;
    const status = searchParams.get('status');
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const rooms = searchParams.get('rooms')?.split(',').map(r => parseInt(r));
    const bbox = searchParams.get('bbox')?.split(',').map(c => parseFloat(c));
    const sort = searchParams.get('sort') || 'relevance';
    const query = searchParams.get('query');
    
    const { where, orderBy } = buildProjectsQuery({
      developerId,
      status,
      minPrice,
      maxPrice,
      rooms,
      bbox,
      sort,
      query,
    });
    
    const projects = await prisma.project.findMany({
      where,
      orderBy,
      take: limit + 1,
      cursor: cursor ? { id: parseInt(cursor) } : undefined,
      include: {
        developer: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    
    const hasMore = projects.length > limit;
    const data = hasMore ? projects.slice(0, limit) : projects;
    const nextCursor = hasMore ? data[data.length - 1].id.toString() : null;
    
    // Получение фасетов для фильтрации
    const facets = await getFacets(where);
    
    return NextResponse.json({
      data,
      pagination: {
        hasMore,
        nextCursor,
      },
      facets,
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

async function getFacets(where: any) {
  // Реализация получения фасетов
  // ...
  return {};
}
```

## Заключение

Данная структура проекта обеспечивает организованный и масштабируемый подход к разработке B2C-агрегатора новостроек. Структура соответствует рекомендациям Next.js и лучшим практикам разработки, что позволяет эффективно работать над проектом и легко добавлять новую функциональность.