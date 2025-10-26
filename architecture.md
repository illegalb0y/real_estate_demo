# Архитектура B2C-агрегатора новостроек

## Общая архитектура системы

```mermaid
graph TD
    Client[Клиент/Браузер] --> |HTTP/HTTPS| NextJS[Next.js Frontend]
    NextJS --> |API Routes| Backend[Backend Services]
    Backend --> |Prisma ORM| Database[(PostgreSQL)]
    Backend --> |Import| DataFeeds[JSON/CSV Feeds]
    NextJS --> |Leaflet| Maps[OSM Maps]
    
    subgraph "Frontend Layer"
        NextJS
        Maps
        UI[UI Components]
        NextJS --> UI
    end
    
    subgraph "Backend Layer"
        Backend
        Search[Search Engine]
        LeadSystem[Lead Management]
        ImportSystem[Data Import System]
        Backend --> Search
        Backend --> LeadSystem
        Backend --> ImportSystem
    end
    
    subgraph "Data Layer"
        Database
        DataFeeds
    end
```

## Компоненты системы

### Frontend Layer

1. **Next.js Application (App Router)**
   - Server-Side Rendering (SSR) для оптимальной SEO и производительности
   - Клиентские компоненты для интерактивных элементов
   - Серверные компоненты для статического контента
   - API Routes для обработки запросов

2. **UI Components**
   - Компоненты на основе React с использованием Tailwind CSS
   - Адаптивный дизайн для всех устройств
   - Модульная структура для переиспользования компонентов

3. **Map Integration**
   - Leaflet.js для интерактивных карт
   - OpenStreetMap (OSM) в качестве провайдера карт
   - Кластеризация объектов для оптимизации отображения
   - Синхронизация с фильтрами и списком объектов

### Backend Layer

1. **API Services**
   - RESTful API для взаимодействия с фронтендом
   - Обработка запросов поиска и фильтрации
   - Управление лидами и избранным
   - Административные функции

2. **Search Engine**
   - Полнотекстовый поиск с использованием PostgreSQL tsvector и GIN-индексов
   - Геопространственный поиск с оптимизацией bbox
   - Фасетная навигация и агрегация данных
   - Интеллектуальная сортировка результатов

3. **Lead Management System**
   - Валидация и обработка заявок
   - Защита от спама и ботов
   - Логирование и хранение данных
   - Ограничение частоты запросов

4. **Data Import System**
   - Импорт данных из JSON/CSV файлов
   - Нормализация и валидация данных
   - Обновление базы данных
   - Логирование процесса импорта

### Data Layer

1. **PostgreSQL Database**
   - Реляционная структура данных
   - Индексация для быстрого поиска
   - Геопространственные возможности
   - Полнотекстовый поиск

2. **External Data Feeds**
   - JSON/CSV файлы с данными о новостройках
   - Фиктивные фиды для демонстрации импорта
   - Структурированные данные о застройщиках, проектах и квартирах

## Структура базы данных

```mermaid
erDiagram
    Developer ||--o{ Project : creates
    Project ||--o{ Building : contains
    Building ||--o{ Listing : has
    Listing }o--o{ Favorite : saved_in
    Listing ||--o{ Lead : generates
    
    Developer {
        int id PK
        string name
        string description
        string logo_url
        string website
        string contact_info
        timestamp created_at
        timestamp updated_at
    }
    
    Project {
        int id PK
        int developer_id FK
        string name
        string description
        string address
        float latitude
        float longitude
        string status
        date completion_date
        jsonb features
        jsonb images
        tsvector search_vector
        timestamp created_at
        timestamp updated_at
    }
    
    Building {
        int id PK
        int project_id FK
        string name
        int floors
        string address
        float latitude
        float longitude
        string status
        date completion_date
        timestamp created_at
        timestamp updated_at
    }
    
    Listing {
        int id PK
        int building_id FK
        int project_id FK
        string type
        int rooms
        float area
        int floor
        float price
        string status
        jsonb features
        jsonb images
        string layout_url
        tsvector search_vector
        timestamp created_at
        timestamp updated_at
    }
    
    Favorite {
        string client_id
        int listing_id FK
        timestamp created_at
    }
    
    Lead {
        int id PK
        int listing_id FK
        string name
        string phone
        string email
        string message
        string status
        timestamp created_at
        timestamp updated_at
    }
```

## API-интерфейсы

### Публичные API

1. **GET /api/projects**
   - Получение списка проектов с фильтрацией и пагинацией
   - Параметры: фильтры, сортировка, пагинация
   - Ответ: список проектов с базовой информацией

2. **GET /api/projects/:id**
   - Получение детальной информации о проекте
   - Параметры: id проекта
   - Ответ: полная информация о проекте

3. **GET /api/listings**
   - Получение списка квартир с фильтрацией и пагинацией
   - Параметры: фильтры, сортировка, пагинация
   - Ответ: список квартир с базовой информацией

4. **GET /api/listings/:id**
   - Получение детальной информации о квартире
   - Параметры: id квартиры
   - Ответ: полная информация о квартире

5. **GET /api/developers**
   - Получение списка застройщиков
   - Параметры: фильтры, сортировка
   - Ответ: список застройщиков с базовой информацией

6. **GET /api/suggest**
   - Автодополнение для поиска
   - Параметры: query (строка поиска)
   - Ответ: список подсказок

7. **POST /api/leads**
   - Создание новой заявки
   - Тело запроса: данные заявки
   - Ответ: статус создания заявки

8. **GET /api/favorites**
   - Получение списка избранного
   - Параметры: client_id
   - Ответ: список избранных объектов

9. **POST /api/favorites**
   - Добавление объекта в избранное
   - Тело запроса: client_id, listing_id
   - Ответ: статус добавления

10. **DELETE /api/favorites/:id**
    - Удаление объекта из избранного
    - Параметры: id записи
    - Ответ: статус удаления

### Административные API

1. **POST /api/admin/import**
   - Импорт данных из файла
   - Тело запроса: файл или URL
   - Ответ: статус импорта

2. **GET /api/admin/import/status**
   - Получение статуса импорта
   - Ответ: информация о статусе импорта

3. **GET /api/admin/leads**
   - Получение списка заявок
   - Параметры: фильтры, сортировка, пагинация
   - Ответ: список заявок

4. **GET /api/health**
   - Проверка работоспособности системы
   - Ответ: статус системы

## Структура проекта Next.js

```
realestate/
├── app/                      # App Router структура
│   ├── api/                  # API Routes
│   │   ├── projects/         # API для проектов
│   │   ├── listings/         # API для квартир
│   │   ├── developers/       # API для застройщиков
│   │   ├── suggest/          # API для автодополнения
│   │   ├── leads/            # API для заявок
│   │   ├── favorites/        # API для избранного
│   │   ├── admin/            # Административные API
│   │   └── health/           # API для проверки работоспособности
│   ├── admin/                # Административная панель
│   ├── projects/             # Страница каталога проектов
│   │   └── [id]/             # Страница проекта
│   ├── listings/             # Страница каталога квартир
│   │   └── [id]/             # Страница квартиры
│   ├── thanks/               # Страница благодарности
│   ├── page.tsx              # Главная страница
│   ├── layout.tsx            # Корневой layout
│   └── globals.css           # Глобальные стили
├── components/               # React компоненты
│   ├── ui/                   # UI компоненты
│   ├── map/                  # Компоненты карты
│   ├── search/               # Компоненты поиска
│   ├── filters/              # Компоненты фильтров
│   ├── project/              # Компоненты проекта
│   ├── listing/              # Компоненты квартиры
│   ├── admin/                # Компоненты админки
│   └── layout/               # Компоненты layout
├── lib/                      # Утилиты и хелперы
│   ├── prisma/               # Prisma клиент и схема
│   ├── search/               # Логика поиска
│   ├── map/                  # Логика карты
│   ├── import/               # Логика импорта данных
│   └── utils/                # Общие утилиты
├── public/                   # Статические файлы
│   ├── images/               # Изображения
│   ├── icons/                # Иконки
│   └── data/                 # Демо-данные
├── prisma/                   # Prisma ORM
│   ├── schema.prisma         # Схема базы данных
│   └── migrations/           # Миграции
├── docker/                   # Docker конфигурация
│   ├── Dockerfile            # Dockerfile для приложения
│   ├── docker-compose.yml    # Docker Compose конфигурация
│   └── postgres/             # Конфигурация PostgreSQL
├── tests/                    # Тесты
│   ├── api/                  # API тесты
│   └── e2e/                  # E2E тесты
├── .env                      # Переменные окружения
├── .env.example              # Пример переменных окружения
├── package.json              # Зависимости и скрипты
├── tsconfig.json             # TypeScript конфигурация
├── next.config.js            # Next.js конфигурация
├── tailwind.config.js        # Tailwind CSS конфигурация
├── .eslintrc.js              # ESLint конфигурация
├── .prettierrc               # Prettier конфигурация
├── jest.config.js            # Jest конфигурация
├── README.md                 # Документация
└── openapi.yaml              # OpenAPI спецификация
```

## Пользовательские интерфейсы

### Главная страница

```mermaid
graph TD
    Header[Шапка сайта с логотипом и навигацией]
    SearchBar[Поисковая строка с автодополнением]
    ExpressFilters[Экспресс-фильтры]
    Map[Интерактивная карта с объектами]
    FeaturedProjects[Витрина премиальных проектов]
    Footer[Подвал сайта]
    
    Header --> SearchBar
    SearchBar --> ExpressFilters
    ExpressFilters --> Map
    Map --> FeaturedProjects
    FeaturedProjects --> Footer
```

### Каталог объектов

```mermaid
graph TD
    Header[Шапка сайта]
    Filters[Панель фильтров]
    ViewToggle[Переключатель представления]
    SortOptions[Опции сортировки]
    ResultsList[Список результатов]
    ResultsMap[Карта с результатами]
    Pagination[Пагинация]
    Footer[Подвал сайта]
    
    Header --> Filters
    Filters --> ViewToggle
    ViewToggle --> SortOptions
    SortOptions --> ResultsList
    ResultsList --> ResultsMap
    ResultsMap --> Pagination
    Pagination --> Footer
```

### Карточка проекта

```mermaid
graph TD
    Header[Шапка сайта]
    ProjectHeader[Заголовок проекта с изображением]
    Gallery[Галерея изображений]
    ProjectInfo[Информация о проекте]
    LocationInfo[Информация о расположении с картой]
    ListingsFilter[Фильтр квартир]
    ListingsList[Список доступных квартир]
    ProjectStats[Статистика по проекту]
    Footer[Подвал сайта]
    
    Header --> ProjectHeader
    ProjectHeader --> Gallery
    Gallery --> ProjectInfo
    ProjectInfo --> LocationInfo
    LocationInfo --> ListingsFilter
    ListingsFilter --> ListingsList
    ListingsList --> ProjectStats
    ProjectStats --> Footer
```

### Детали лота

```mermaid
graph TD
    Header[Заголовок лота]
    Layout[Визуализация планировки]
    TechSpecs[Технические характеристики]
    FinancialInfo[Финансовая информация]
    LeadForm[Форма оставления заявки]
    
    Header --> Layout
    Layout --> TechSpecs
    TechSpecs --> FinancialInfo
    FinancialInfo --> LeadForm
```

### Административная панель

```mermaid
graph TD
    Header[Шапка админки]
    Sidebar[Боковое меню]
    ImportForm[Форма импорта данных]
    ImportLogs[Логи импорта]
    DataEditor[Редактор данных]
    LeadsList[Список заявок]
    Footer[Подвал админки]
    
    Header --> Sidebar
    Sidebar --> ImportForm
    ImportForm --> ImportLogs
    ImportLogs --> DataEditor
    DataEditor --> LeadsList
    LeadsList --> Footer
```

## Стратегия развертывания

### Локальное развертывание

1. Клонирование репозитория
2. Установка зависимостей
3. Настройка переменных окружения
4. Запуск базы данных
5. Применение миграций
6. Запуск приложения в режиме разработки

### Docker развертывание

1. Клонирование репозитория
2. Настройка переменных окружения
3. Запуск Docker Compose
4. Автоматическое применение миграций
5. Автоматический запуск приложения

## Безопасность

1. **CORS-правила**
   - Ограничение доступа к API только с разрешенных доменов
   - Настройка заголовков безопасности

2. **Защита от атак**
   - Валидация входных данных
   - Ограничение частоты запросов (rate limiting)
   - Защита от XSS и CSRF атак

3. **Конфигурация**
   - Безопасное хранение переменных окружения
   - Разделение конфигурации для разных окружений

## Производительность

1. **Оптимизация базы данных**
   - Индексация критичных полей
   - Оптимизация запросов
   - Кэширование результатов

2. **Оптимизация фронтенда**
   - Ленивая загрузка компонентов
   - Оптимизация изображений
   - Минимизация JavaScript и CSS

3. **Оптимизация API**
   - Пагинация на основе курсоров
   - Частичная загрузка данных
   - Кэширование ответов

## Заключение

Данная архитектура обеспечивает создание полнофункционального демо-сайта агрегатора новостроек с интуитивной навигацией, удобным поиском и современным интерфейсом. Система спроектирована с учетом требований к производительности, безопасности и удобству использования.