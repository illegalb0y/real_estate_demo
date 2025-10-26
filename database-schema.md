# Структура базы данных B2C-агрегатора новостроек

В этом документе описана структура базы данных для B2C-агрегатора новостроек. База данных будет реализована с использованием PostgreSQL и Prisma ORM.

## Схема Prisma

Ниже представлена схема Prisma, которая определяет структуру базы данных:

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Модель застройщика
model Developer {
  id          Int       @id @default(autoincrement())
  name        String    @unique
  description String?   @db.Text
  logoUrl     String?
  website     String?
  contactInfo String?
  projects    Project[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@map("developers")
}

// Модель жилого комплекса
model Project {
  id           Int        @id @default(autoincrement())
  name         String
  description  String?    @db.Text
  address      String
  latitude     Float?
  longitude    Float?
  status       String     // "under_construction", "completed", "planned"
  completionDate DateTime?
  features     Json?
  images       Json?      // Массив URL изображений
  searchVector Unsupported("tsvector")?
  
  // Отношения
  developerId  Int
  developer    Developer  @relation(fields: [developerId], references: [id])
  buildings    Building[]
  listings     Listing[]
  
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt

  @@index([latitude, longitude])
  @@index([searchVector], type: Gin)
  @@map("projects")
}

// Модель здания в составе ЖК
model Building {
  id            Int       @id @default(autoincrement())
  name          String
  floors        Int
  address       String
  latitude      Float?
  longitude     Float?
  status        String    // "under_construction", "completed", "planned"
  completionDate DateTime?
  
  // Отношения
  projectId     Int
  project       Project   @relation(fields: [projectId], references: [id])
  listings      Listing[]
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([latitude, longitude])
  @@map("buildings")
}

// Модель квартиры/лота
model Listing {
  id           Int       @id @default(autoincrement())
  type         String    // "apartment", "studio", "penthouse", "commercial"
  rooms        Int
  area         Float
  floor        Int
  price        Float
  status       String    // "available", "reserved", "sold"
  features     Json?
  images       Json?     // Массив URL изображений
  layoutUrl    String?
  searchVector Unsupported("tsvector")?
  
  // Отношения
  buildingId   Int
  building     Building  @relation(fields: [buildingId], references: [id])
  projectId    Int
  project      Project   @relation(fields: [projectId], references: [id])
  favorites    Favorite[]
  leads        Lead[]
  
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt

  @@index([rooms, area, price])
  @@index([searchVector], type: Gin)
  @@map("listings")
}

// Модель избранного
model Favorite {
  id        Int      @id @default(autoincrement())
  clientId  String   // ID клиента из localStorage
  
  // Отношения
  listingId Int
  listing   Listing  @relation(fields: [listingId], references: [id])
  
  createdAt DateTime @default(now())

  @@unique([clientId, listingId])
  @@map("favorites")
}

// Модель заявки
model Lead {
  id        Int      @id @default(autoincrement())
  name      String
  phone     String
  email     String?
  message   String?  @db.Text
  status    String   @default("new") // "new", "processing", "contacted", "closed"
  
  // Отношения
  listingId Int
  listing   Listing  @relation(fields: [listingId], references: [id])
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("leads")
}

// Модель для логирования импорта данных
model ImportLog {
  id          Int      @id @default(autoincrement())
  source      String   // Источник данных (файл, URL)
  status      String   // "success", "error", "in_progress"
  totalItems  Int      @default(0)
  processedItems Int   @default(0)
  errorMessage String? @db.Text
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("import_logs")
}
```

## Описание моделей

### Developer (Застройщик)

Модель `Developer` представляет компанию-застройщика, которая создает жилые комплексы.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| name | String | Название застройщика |
| description | String? | Описание застройщика |
| logoUrl | String? | URL логотипа |
| website | String? | Веб-сайт |
| contactInfo | String? | Контактная информация |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

### Project (Жилой комплекс)

Модель `Project` представляет жилой комплекс, который состоит из одного или нескольких зданий.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| name | String | Название ЖК |
| description | String? | Описание ЖК |
| address | String | Адрес |
| latitude | Float? | Широта |
| longitude | Float? | Долгота |
| status | String | Статус строительства |
| completionDate | DateTime? | Дата завершения строительства |
| features | Json? | Особенности и характеристики ЖК |
| images | Json? | Массив URL изображений |
| searchVector | tsvector? | Вектор для полнотекстового поиска |
| developerId | Int | ID застройщика |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

### Building (Здание)

Модель `Building` представляет отдельное здание в составе жилого комплекса.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| name | String | Название здания |
| floors | Int | Количество этажей |
| address | String | Адрес |
| latitude | Float? | Широта |
| longitude | Float? | Долгота |
| status | String | Статус строительства |
| completionDate | DateTime? | Дата завершения строительства |
| projectId | Int | ID жилого комплекса |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

### Listing (Квартира/Лот)

Модель `Listing` представляет отдельную квартиру или коммерческое помещение.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| type | String | Тип помещения |
| rooms | Int | Количество комнат |
| area | Float | Площадь в кв.м. |
| floor | Int | Этаж |
| price | Float | Цена |
| status | String | Статус продажи |
| features | Json? | Особенности и характеристики |
| images | Json? | Массив URL изображений |
| layoutUrl | String? | URL планировки |
| searchVector | tsvector? | Вектор для полнотекстового поиска |
| buildingId | Int | ID здания |
| projectId | Int | ID жилого комплекса |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

### Favorite (Избранное)

Модель `Favorite` представляет сохраненные пользователем объекты в избранное.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| clientId | String | ID клиента из localStorage |
| listingId | Int | ID квартиры |
| createdAt | DateTime | Дата создания записи |

### Lead (Заявка)

Модель `Lead` представляет заявку от клиента на конкретную квартиру.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| name | String | Имя клиента |
| phone | String | Телефон |
| email | String? | Email |
| message | String? | Сообщение |
| status | String | Статус заявки |
| listingId | Int | ID квартиры |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

### ImportLog (Лог импорта)

Модель `ImportLog` используется для отслеживания процесса импорта данных.

| Поле | Тип | Описание |
|------|-----|----------|
| id | Int | Уникальный идентификатор |
| source | String | Источник данных |
| status | String | Статус импорта |
| totalItems | Int | Общее количество элементов |
| processedItems | Int | Обработано элементов |
| errorMessage | String? | Сообщение об ошибке |
| createdAt | DateTime | Дата создания записи |
| updatedAt | DateTime | Дата обновления записи |

## Индексы и оптимизация

В схеме определены следующие индексы для оптимизации запросов:

1. Индексы для геопространственного поиска:
   - `@@index([latitude, longitude])` для моделей `Project` и `Building`

2. Индексы для полнотекстового поиска:
   - `@@index([searchVector], type: Gin)` для моделей `Project` и `Listing`

3. Индексы для фильтрации:
   - `@@index([rooms, area, price])` для модели `Listing`

4. Уникальные индексы:
   - `@@unique([clientId, listingId])` для модели `Favorite`

## Миграции

Для создания и обновления базы данных будут использоваться миграции Prisma. Миграции будут автоматически генерироваться на основе изменений в схеме и применяться при запуске приложения.

## Полнотекстовый поиск

Для реализации полнотекстового поиска будут использоваться возможности PostgreSQL:

1. Создание и обновление `tsvector` полей при создании и обновлении записей
2. Использование GIN-индексов для быстрого поиска
3. Ранжирование результатов с использованием функции `ts_rank`

## Геопространственный поиск

Для реализации геопространственного поиска будут использоваться:

1. Координаты (широта и долгота) для объектов
2. Поиск по bbox (bounding box) для отображения объектов на карте
3. Расчет расстояния для сортировки результатов

## Заключение

Данная структура базы данных обеспечивает хранение всех необходимых данных для функционирования B2C-агрегатора новостроек. Она оптимизирована для быстрого поиска и фильтрации данных, а также для геопространственных запросов.