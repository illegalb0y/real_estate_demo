# API-документация B2C-агрегатора новостроек

В этом документе описаны API-интерфейсы для B2C-агрегатора новостроек. API реализовано с использованием Next.js API Routes и соответствует спецификации OpenAPI 3.0.

## Спецификация OpenAPI 3.0

Ниже представлена спецификация API в формате YAML:

```yaml
openapi: 3.0.0
info:
  title: B2C-агрегатор новостроек API
  description: API для взаимодействия с B2C-агрегатором новостроек
  version: 1.0.0
  contact:
    name: Команда разработки
    email: dev@realestate-aggregator.com

servers:
  - url: http://localhost:3000/api
    description: Локальный сервер разработки
  - url: https://realestate-aggregator.com/api
    description: Продакшн сервер

tags:
  - name: projects
    description: Операции с жилыми комплексами
  - name: listings
    description: Операции с квартирами
  - name: developers
    description: Операции с застройщиками
  - name: search
    description: Поиск и автодополнение
  - name: favorites
    description: Операции с избранным
  - name: leads
    description: Операции с заявками
  - name: admin
    description: Административные операции
  - name: health
    description: Проверка работоспособности системы

paths:
  /projects:
    get:
      summary: Получение списка проектов
      description: Возвращает список проектов с возможностью фильтрации и пагинации
      tags:
        - projects
      parameters:
        - $ref: '#/components/parameters/limitParam'
        - $ref: '#/components/parameters/cursorParam'
        - in: query
          name: developerId
          schema:
            type: integer
          description: Фильтр по ID застройщика
        - in: query
          name: status
          schema:
            type: string
            enum: [under_construction, completed, planned]
          description: Фильтр по статусу проекта
        - in: query
          name: minPrice
          schema:
            type: number
          description: Минимальная цена квартиры в проекте
        - in: query
          name: maxPrice
          schema:
            type: number
          description: Максимальная цена квартиры в проекте
        - in: query
          name: rooms
          schema:
            type: array
            items:
              type: integer
          style: form
          explode: false
          description: Фильтр по количеству комнат
        - in: query
          name: bbox
          schema:
            type: string
          description: Географический bbox в формате "minLat,minLng,maxLat,maxLng"
        - in: query
          name: sort
          schema:
            type: string
            enum: [price_asc, price_desc, date_asc, date_desc, relevance]
            default: relevance
          description: Сортировка результатов
        - in: query
          name: query
          schema:
            type: string
          description: Поисковый запрос
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/ProjectSummary'
                  pagination:
                    $ref: '#/components/schemas/Pagination'
                  facets:
                    $ref: '#/components/schemas/Facets'
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /projects/{id}:
    get:
      summary: Получение информации о проекте
      description: Возвращает детальную информацию о проекте по его ID
      tags:
        - projects
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
          description: ID проекта
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ProjectDetail'
        '404':
          $ref: '#/components/responses/NotFound'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /listings:
    get:
      summary: Получение списка квартир
      description: Возвращает список квартир с возможностью фильтрации и пагинации
      tags:
        - listings
      parameters:
        - $ref: '#/components/parameters/limitParam'
        - $ref: '#/components/parameters/cursorParam'
        - in: query
          name: projectId
          schema:
            type: integer
          description: Фильтр по ID проекта
        - in: query
          name: buildingId
          schema:
            type: integer
          description: Фильтр по ID здания
        - in: query
          name: developerId
          schema:
            type: integer
          description: Фильтр по ID застройщика
        - in: query
          name: type
          schema:
            type: string
            enum: [apartment, studio, penthouse, commercial]
          description: Фильтр по типу помещения
        - in: query
          name: rooms
          schema:
            type: array
            items:
              type: integer
          style: form
          explode: false
          description: Фильтр по количеству комнат
        - in: query
          name: minArea
          schema:
            type: number
          description: Минимальная площадь
        - in: query
          name: maxArea
          schema:
            type: number
          description: Максимальная площадь
        - in: query
          name: minPrice
          schema:
            type: number
          description: Минимальная цена
        - in: query
          name: maxPrice
          schema:
            type: number
          description: Максимальная цена
        - in: query
          name: minFloor
          schema:
            type: integer
          description: Минимальный этаж
        - in: query
          name: maxFloor
          schema:
            type: integer
          description: Максимальный этаж
        - in: query
          name: status
          schema:
            type: string
            enum: [available, reserved, sold]
          description: Фильтр по статусу
        - in: query
          name: bbox
          schema:
            type: string
          description: Географический bbox в формате "minLat,minLng,maxLat,maxLng"
        - in: query
          name: sort
          schema:
            type: string
            enum: [price_asc, price_desc, area_asc, area_desc, date_asc, date_desc, relevance]
            default: relevance
          description: Сортировка результатов
        - in: query
          name: query
          schema:
            type: string
          description: Поисковый запрос
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/ListingSummary'
                  pagination:
                    $ref: '#/components/schemas/Pagination'
                  facets:
                    $ref: '#/components/schemas/Facets'
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /listings/{id}:
    get:
      summary: Получение информации о квартире
      description: Возвращает детальную информацию о квартире по ее ID
      tags:
        - listings
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
          description: ID квартиры
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ListingDetail'
        '404':
          $ref: '#/components/responses/NotFound'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /developers:
    get:
      summary: Получение списка застройщиков
      description: Возвращает список застройщиков
      tags:
        - developers
      parameters:
        - $ref: '#/components/parameters/limitParam'
        - $ref: '#/components/parameters/cursorParam'
        - in: query
          name: sort
          schema:
            type: string
            enum: [name_asc, name_desc, projects_count]
            default: name_asc
          description: Сортировка результатов
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/DeveloperSummary'
                  pagination:
                    $ref: '#/components/schemas/Pagination'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /developers/{id}:
    get:
      summary: Получение информации о застройщике
      description: Возвращает детальную информацию о застройщике по его ID
      tags:
        - developers
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
          description: ID застройщика
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/DeveloperDetail'
        '404':
          $ref: '#/components/responses/NotFound'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /suggest:
    get:
      summary: Автодополнение для поиска
      description: Возвращает подсказки для поискового запроса
      tags:
        - search
      parameters:
        - in: query
          name: query
          required: true
          schema:
            type: string
          description: Поисковый запрос
        - in: query
          name: limit
          schema:
            type: integer
            default: 10
          description: Максимальное количество подсказок
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/Suggestion'
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /favorites:
    get:
      summary: Получение списка избранного
      description: Возвращает список избранных объектов для клиента
      tags:
        - favorites
      parameters:
        - in: query
          name: clientId
          required: true
          schema:
            type: string
          description: ID клиента из localStorage
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/ListingSummary'
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
    
    post:
      summary: Добавление объекта в избранное
      description: Добавляет объект в избранное для клиента
      tags:
        - favorites
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - clientId
                - listingId
              properties:
                clientId:
                  type: string
                  description: ID клиента из localStorage
                listingId:
                  type: integer
                  description: ID квартиры
      responses:
        '201':
          description: Объект успешно добавлен в избранное
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                    description: ID записи в избранном
                  message:
                    type: string
                    example: "Объект успешно добавлен в избранное"
        '400':
          $ref: '#/components/responses/BadRequest'
        '409':
          description: Объект уже в избранном
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /favorites/{id}:
    delete:
      summary: Удаление объекта из избранного
      description: Удаляет объект из избранного
      tags:
        - favorites
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: integer
          description: ID записи в избранном
        - in: query
          name: clientId
          required: true
          schema:
            type: string
          description: ID клиента из localStorage
      responses:
        '200':
          description: Объект успешно удален из избранного
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: "Объект успешно удален из избранного"
        '400':
          $ref: '#/components/responses/BadRequest'
        '404':
          $ref: '#/components/responses/NotFound'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /leads:
    post:
      summary: Создание заявки
      description: Создает новую заявку от клиента
      tags:
        - leads
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
                - name
                - phone
                - listingId
              properties:
                name:
                  type: string
                  description: Имя клиента
                phone:
                  type: string
                  description: Телефон клиента
                email:
                  type: string
                  format: email
                  description: Email клиента
                message:
                  type: string
                  description: Сообщение от клиента
                listingId:
                  type: integer
                  description: ID квартиры
      responses:
        '201':
          description: Заявка успешно создана
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                    description: ID заявки
                  message:
                    type: string
                    example: "Заявка успешно создана"
        '400':
          $ref: '#/components/responses/BadRequest'
        '429':
          description: Слишком много запросов
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /admin/import:
    post:
      summary: Импорт данных
      description: Импортирует данные из файла или URL
      tags:
        - admin
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                file:
                  type: string
                  format: binary
                  description: Файл с данными (JSON или CSV)
                url:
                  type: string
                  format: uri
                  description: URL для импорта данных
                type:
                  type: string
                  enum: [developers, projects, buildings, listings]
                  description: Тип импортируемых данных
              oneOf:
                - required: [file, type]
                - required: [url, type]
      responses:
        '202':
          description: Импорт запущен
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                    description: ID процесса импорта
                  message:
                    type: string
                    example: "Импорт запущен"
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /admin/import/status:
    get:
      summary: Статус импорта
      description: Возвращает статус процесса импорта
      tags:
        - admin
      parameters:
        - in: query
          name: id
          schema:
            type: integer
          description: ID процесса импорта
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                    description: ID процесса импорта
                  status:
                    type: string
                    enum: [success, error, in_progress]
                    description: Статус импорта
                  totalItems:
                    type: integer
                    description: Общее количество элементов
                  processedItems:
                    type: integer
                    description: Обработано элементов
                  errorMessage:
                    type: string
                    description: Сообщение об ошибке
                  createdAt:
                    type: string
                    format: date-time
                    description: Дата создания
                  updatedAt:
                    type: string
                    format: date-time
                    description: Дата обновления
        '400':
          $ref: '#/components/responses/BadRequest'
        '404':
          $ref: '#/components/responses/NotFound'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /admin/leads:
    get:
      summary: Получение списка заявок
      description: Возвращает список заявок с возможностью фильтрации и пагинации
      tags:
        - admin
        - leads
      parameters:
        - $ref: '#/components/parameters/limitParam'
        - $ref: '#/components/parameters/cursorParam'
        - in: query
          name: status
          schema:
            type: string
            enum: [new, processing, contacted, closed]
          description: Фильтр по статусу заявки
        - in: query
          name: sort
          schema:
            type: string
            enum: [date_asc, date_desc]
            default: date_desc
          description: Сортировка результатов
      responses:
        '200':
          description: Успешный ответ
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/LeadDetail'
                  pagination:
                    $ref: '#/components/schemas/Pagination'
        '400':
          $ref: '#/components/responses/BadRequest'
        '500':
          $ref: '#/components/responses/ServerError'
  
  /health:
    get:
      summary: Проверка работоспособности системы
      description: Возвращает статус работоспособности системы
      tags:
        - health
      responses:
        '200':
          description: Система работает нормально
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    example: "ok"
                  version:
                    type: string
                    example: "1.0.0"
                  timestamp:
                    type: string
                    format: date-time
        '500':
          $ref: '#/components/responses/ServerError'

components:
  parameters:
    limitParam:
      in: query
      name: limit
      schema:
        type: integer
        default: 20
        minimum: 1
        maximum: 100
      description: Количество элементов на странице
    
    cursorParam:
      in: query
      name: cursor
      schema:
        type: string
      description: Курсор для пагинации
  
  schemas:
    ProjectSummary:
      type: object
      properties:
        id:
          type: integer
          description: Уникальный идентификатор
        name:
          type: string
          description: Название ЖК
        address:
          type: string
          description: Адрес
        status:
          type: string
          enum: [under_construction, completed, planned]
          description: Статус строительства
        completionDate:
          type: string
          format: date
          description: Дата завершения строительства
        minPrice:
          type: number
          description: Минимальная цена квартиры в проекте
        developerId:
          type: integer
          description: ID застройщика
        developerName:
          type: string
          description: Название застройщика
        latitude:
          type: number
          format: float
          description: Широта
        longitude:
          type: number
          format: float
          description: Долгота
        mainImage:
          type: string
          description: URL главного изображения
        createdAt:
          type: string
          format: date-time
          description: Дата создания записи
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления записи
    
    ProjectDetail:
      allOf:
        - $ref: '#/components/schemas/ProjectSummary'
        - type: object
          properties:
            description:
              type: string
              description: Описание ЖК
            features:
              type: object
              description: Особенности и характеристики ЖК
            images:
              type: array
              items:
                type: string
              description: Массив URL изображений
            buildings:
              type: array
              items:
                $ref: '#/components/schemas/BuildingSummary'
              description: Здания в составе ЖК
            listings:
              type: array
              items:
                $ref: '#/components/schemas/ListingSummary'
              description: Квартиры в проекте
            developer:
              $ref: '#/components/schemas/DeveloperSummary'
              description: Информация о застройщике
    
    BuildingSummary:
      type: object
      properties:
        id:
          type: integer
          description: Уникальный идентификатор
        name:
          type: string
          description: Название здания
        floors:
          type: integer
          description: Количество этажей
        address:
          type: string
          description: Адрес
        status:
          type: string
          enum: [under_construction, completed, planned]
          description: Статус строительства
        completionDate:
          type: string
          format: date
          description: Дата завершения строительства
        projectId:
          type: integer
          description: ID жилого комплекса
        latitude:
          type: number
          format: float
          description: Широта
        longitude:
          type: number
          format: float
          description: Долгота
        createdAt:
          type: string
          format: date-time
          description: Дата создания записи
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления записи
    
    ListingSummary:
      type: object
      properties:
        id:
          type: integer
          description: Уникальный идентификатор
        type:
          type: string
          enum: [apartment, studio, penthouse, commercial]
          description: Тип помещения
        rooms:
          type: integer
          description: Количество комнат
        area:
          type: number
          format: float
          description: Площадь в кв.м.
        floor:
          type: integer
          description: Этаж
        price:
          type: number
          format: float
          description: Цена
        status:
          type: string
          enum: [available, reserved, sold]
          description: Статус продажи
        buildingId:
          type: integer
          description: ID здания
        projectId:
          type: integer
          description: ID жилого комплекса
        projectName:
          type: string
          description: Название жилого комплекса
        developerId:
          type: integer
          description: ID застройщика
        developerName:
          type: string
          description: Название застройщика
        mainImage:
          type: string
          description: URL главного изображения
        createdAt:
          type: string
          format: date-time
          description: Дата создания записи
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления записи
    
    ListingDetail:
      allOf:
        - $ref: '#/components/schemas/ListingSummary'
        - type: object
          properties:
            features:
              type: object
              description: Особенности и характеристики
            images:
              type: array
              items:
                type: string
              description: Массив URL изображений
            layoutUrl:
              type: string
              description: URL планировки
            building:
              $ref: '#/components/schemas/BuildingSummary'
              description: Информация о здании
            project:
              $ref: '#/components/schemas/ProjectSummary'
              description: Информация о жилом комплексе
    
    DeveloperSummary:
      type: object
      properties:
        id:
          type: integer
          description: Уникальный идентификатор
        name:
          type: string
          description: Название застройщика
        logoUrl:
          type: string
          description: URL логотипа
        projectsCount:
          type: integer
          description: Количество проектов
        createdAt:
          type: string
          format: date-time
          description: Дата создания записи
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления записи
    
    DeveloperDetail:
      allOf:
        - $ref: '#/components/schemas/DeveloperSummary'
        - type: object
          properties:
            description:
              type: string
              description: Описание застройщика
            website:
              type: string
              description: Веб-сайт
            contactInfo:
              type: string
              description: Контактная информация
            projects:
              type: array
              items:
                $ref: '#/components/schemas/ProjectSummary'
              description: Проекты застройщика
    
    Suggestion:
      type: object
      properties:
        id:
          type: integer
          description: ID объекта
        text:
          type: string
          description: Текст подсказки
        type:
          type: string
          enum: [project, building, developer, address]
          description: Тип подсказки
        highlight:
          type: string
          description: Подсвеченный текст
    
    LeadDetail:
      type: object
      properties:
        id:
          type: integer
          description: Уникальный идентификатор
        name:
          type: string
          description: Имя клиента
        phone:
          type: string
          description: Телефон
        email:
          type: string
          format: email
          description: Email
        message:
          type: string
          description: Сообщение
        status:
          type: string
          enum: [new, processing, contacted, closed]
          description: Статус заявки
        listingId:
          type: integer
          description: ID квартиры
        listing:
          $ref: '#/components/schemas/ListingSummary'
          description: Информация о квартире
        createdAt:
          type: string
          format: date-time
          description: Дата создания записи
        updatedAt:
          type: string
          format: date-time
          description: Дата обновления записи
    
    Pagination:
      type: object
      properties:
        total:
          type: integer
          description: Общее количество элементов
        limit:
          type: integer
          description: Количество элементов на странице
        hasMore:
          type: boolean
          description: Есть ли еще элементы
        nextCursor:
          type: string
          description: Курсор для следующей страницы
    
    Facets:
      type: object
      properties:
        rooms:
          type: array
          items:
            type: object
            properties:
              value:
                type: integer
                description: Значение
              count:
                type: integer
                description: Количество
        priceRanges:
          type: array
          items:
            type: object
            properties:
              min:
                type: number
                description: Минимальная цена
              max:
                type: number
                description: Максимальная цена
              count:
                type: integer
                description: Количество
        areaRanges:
          type: array
          items:
            type: object
            properties:
              min:
                type: number
                description: Минимальная площадь
              max:
                type: number
                description: Максимальная площадь
              count:
                type: integer
                description: Количество
        developers:
          type: array
          items:
            type: object
            properties:
              id:
                type: integer
                description: ID застройщика
              name:
                type: string
                description: Название застройщика
              count:
                type: integer
                description: Количество
        projects:
          type: array
          items:
            type: object
            properties:
              id:
                type: integer
                description: ID проекта
              name:
                type: string
                description: Название проекта
              count:
                type: integer
                description: Количество
        statuses:
          type: array
          items:
            type: object
            properties:
              value:
                type: string
                description: Значение
              count:
                type: integer
                description: Количество
    
    Error:
      type: object
      properties:
        code:
          type: string
          description: Код ошибки
        message:
          type: string
          description: Сообщение об ошибке
  
  responses:
    BadRequest:
      description: Некорректный запрос
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
    
    NotFound:
      description: Ресурс не найден
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
    
    ServerError:
      description: Внутренняя ошибка сервера
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
```

## Описание API-интерфейсов

### Публичные API

#### Проекты (Projects)

1. **GET /api/projects**
   - Получение списка проектов с возможностью фильтрации и пагинации
   - Поддерживает фильтрацию по застройщику, статусу, цене, количеству комнат и географическому положению
   - Возвращает список проектов с базовой информацией, пагинацию и фасеты для фильтрации

2. **GET /api/projects/:id**
   - Получение детальной информации о проекте по его ID
   - Возвращает полную информацию о проекте, включая здания, квартиры и информацию о застройщике

#### Квартиры (Listings)

1. **GET /api/listings**
   - Получение списка квартир с возможностью фильтрации и пагинации
   - Поддерживает фильтрацию по проекту, зданию, застройщику, типу, количеству комнат, площади, цене, этажу, статусу и географическому положению
   - Возвращает список квартир с базовой информацией, пагинацию и фасеты для фильтрации

2. **GET /api/listings/:id**
   - Получение детальной информации о квартире по ее ID
   - Возвращает полную информацию о квартире, включая информацию о здании и проекте

#### Застройщики (Developers)

1. **GET /api/developers**
   - Получение списка застройщиков
   - Поддерживает сортировку по названию и количеству проектов
   - Возвращает список застройщиков с базовой информацией и пагинацию

2. **GET /api/developers/:id**
   - Получение детальной информации о застройщике по его ID
   - Возвращает полную информацию о застройщике, включая список проектов

#### Поиск и автодополнение (Search)

1. **GET /api/suggest**
   - Автодополнение для поиска
   - Принимает поисковый запрос и возвращает список подсказок
   - Подсказки могут быть разных типов: проект, здание, застройщик, адрес

#### Избранное (Favorites)

1. **GET /api/favorites**
   - Получение списка избранных объектов для клиента
   - Требует ID клиента из localStorage
   - Возвращает список избранных квартир

2. **POST /api/favorites**
   - Добавление объекта в избранное для клиента
   - Требует ID клиента из localStorage и ID квартиры
   - Возвращает ID записи в избранном

3. **DELETE /api/favorites/:id**
   - Удаление объекта из избранного
   - Требует ID записи в избранном и ID клиента из localStorage
   - Возвращает сообщение об успешном удалении

#### Заявки (Leads)

1. **POST /api/leads**
   - Создание новой заявки от клиента
   - Требует имя, телефон и ID квартиры
   - Опционально может содержать email и сообщение
   - Возвращает ID заявки

### Административные API

#### Импорт данных (Import)

1. **POST /api/admin/import**
   - Импорт данных из файла или URL
   - Поддерживает импорт застройщиков, проектов, зданий и квартир
   - Возвращает ID процесса импорта

2. **GET /api/admin/import/status**
   - Получение статуса процесса импорта
   - Возвращает информацию о статусе импорта, количестве обработанных элементов и ошибках

#### Управление заявками (Leads Management)

1. **GET /api/admin/leads**
   - Получение списка заявок с возможностью фильтрации и пагинации
   - Поддерживает фильтрацию по статусу и сортировку по дате
   - Возвращает список заявок с полной информацией и пагинацию

### Мониторинг (Health)

1. **GET /api/health**
   - Проверка работоспособности системы
   - Возвращает статус системы, версию и временную метку

## Модели данных

### ProjectSummary

Базовая информация о проекте:
- id: Уникальный идентификатор
- name: Название ЖК
- address: Адрес
- status: Статус строительства
- completionDate: Дата завершения строительства
- minPrice: Минимальная цена квартиры в проекте
- developerId: ID застройщика
- developerName: Название застройщика
- latitude: Широта
- longitude: Долгота
- mainImage: URL главного изображения
- createdAt: Дата создания записи
- updatedAt: Дата обновления записи

### ProjectDetail

Детальная информация о проекте, включает все поля из ProjectSummary, а также:
- description: Описание ЖК
- features: Особенности и характеристики ЖК
- images: Массив URL изображений
- buildings: Здания в составе ЖК
- listings: Квартиры в проекте
- developer: Информация о застройщике

### BuildingSummary

Базовая информация о здании:
- id: Уникальный идентификатор
- name: Название здания
- floors: Количество этажей
- address: Адрес
- status: Статус строительства
- completionDate: Дата завершения строительства
- projectId: ID жилого комплекса
- latitude: Широта
- longitude: Долгота
- createdAt: Дата создания записи
- updatedAt: Дата обновления записи

### ListingSummary

Базовая информация о квартире:
- id: Уникальный идентификатор
- type: Тип помещения
- rooms: Количество комнат
- area: Площадь в кв.м.
- floor: Этаж
- price: Цена
- status: Статус продажи
- buildingId: ID здания
- projectId: ID жилого комплекса
- projectName: Название жилого комплекса
- developerId: ID застройщика
- developerName: Название застройщика
- mainImage: URL главного изображения
- createdAt: Дата создания записи
- updatedAt: Дата обновления записи

### ListingDetail

Детальная информация о квартире, включает все поля из ListingSummary, а также:
- features: Особенности и характеристики
- images: Массив URL изображений
- layoutUrl: URL планировки
- building: Информация о здании
- project: Информация о жилом комплексе

### DeveloperSummary

Базовая информация о застройщике:
- id: Уникальный идентификатор
- name: Название застройщика
- logoUrl: URL логотипа
- projectsCount: Количество проектов
- createdAt: Дата создания записи
- updatedAt: Дата обновления записи

### DeveloperDetail

Детальная информация о застройщике, включает все поля из DeveloperSummary, а также:
- description: Описание застройщика
- website: Веб-сайт
- contactInfo: Контактная информация
- projects: Проекты застройщика

### Suggestion

Подсказка для автодополнения:
- id: ID объекта
- text: Текст подсказки
- type: Тип подсказки (project, building, developer, address)
- highlight: Подсвеченный текст

### LeadDetail

Информация о заявке:
- id: Уникальный идентификатор
- name: Имя клиента
- phone: Телефон
- email: Email
- message: Сообщение
- status: Статус заявки
- listingId: ID квартиры
- listing: Информация о квартире
- createdAt: Дата создания записи
- updatedAt: Дата обновления записи

### Pagination

Информация о пагинации:
- total: Общее количество элементов
- limit: Количество элементов на странице
- hasMore: Есть ли еще элементы
- nextCursor: Курсор для следующей страницы

### Facets

Фасеты для фильтрации:
- rooms: Количество комнат
- priceRanges: Диапазоны цен
- areaRanges: Диапазоны площадей
- developers: Застройщики
- projects: Проекты
- statuses: Статусы

## Заключение

Данная API-документация описывает все необходимые эндпоинты для функционирования B2C-агрегатора новостроек. API спроектировано с учетом требований к функциональности, производительности и безопасности.