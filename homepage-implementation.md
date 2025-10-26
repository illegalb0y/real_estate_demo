# Реализация главной страницы с поиском и картой

В этом документе описана реализация главной страницы B2C-агрегатора новостроек, включая поисковую строку с автодополнением, экспресс-фильтры, интерактивную карту и витрину премиальных проектов.

## Структура главной страницы

Главная страница состоит из следующих основных блоков:

1. **Шапка сайта** - общий компонент для всех страниц
2. **Поисковая строка** - для быстрого поиска по адресам и ЖК с автодополнением
3. **Экспресс-фильтры** - для быстрой фильтрации по основным параметрам
4. **Интерактивная карта** - для отображения объектов на карте
5. **Витрина премиальных проектов** - для отображения избранных проектов
6. **Подвал сайта** - общий компонент для всех страниц

## Реализация страницы

### Файл `src/app/page.tsx`

```tsx
import { Suspense } from 'react';
import SearchBar from '@/components/search/SearchBar';
import ExpressFilters from '@/components/filters/ExpressFilters';
import MapSection from '@/components/sections/MapSection';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import { Skeleton } from '@/components/ui/Skeleton';

export const metadata = {
  title: 'Агрегатор новостроек - Поиск квартир в новостройках',
  description: 'B2C-агрегатор новостроек с интуитивной навигацией, удобным поиском и современным интерфейсом',
};

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Найдите идеальную квартиру в новостройке</h1>
          <p className="text-xl text-secondary-600">
            Удобный поиск, актуальные предложения и подробная информация о новостройках
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <SearchBar placeholder="Введите адрес, название ЖК или застройщика" className="w-full" />
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Быстрый поиск</h2>
        <Suspense fallback={<Skeleton className="h-20 w-full" />}>
          <ExpressFilters />
        </Suspense>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Новостройки на карте</h2>
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <MapSection />
        </Suspense>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Премиальные проекты</h2>
        <Suspense fallback={<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-80 w-full" />
          ))}
        </div>}>
          <FeaturedProjects />
        </Suspense>
      </section>
    </div>
  );
}
```

## Компоненты главной страницы

### Экспресс-фильтры

Компонент `ExpressFilters` предоставляет быстрый доступ к основным фильтрам для поиска квартир.

```tsx
// src/components/filters/ExpressFilters.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Slider } from '@/components/ui/Slider';
import { formatPrice } from '@/lib/utils/formatters';

export default function ExpressFilters() {
  const router = useRouter();
  const [rooms, setRooms] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 30000000]);
  
  const handleRoomToggle = (value: string) => {
    setRooms((prev) => 
      prev.includes(value)
        ? prev.filter((r) => r !== value)
        : [...prev, value]
    );
  };
  
  const handleSearch = () => {
    const params = new URLSearchParams();
    
    if (rooms.length > 0) {
      params.append('rooms', rooms.join(','));
    }
    
    if (priceRange[0] > 0) {
      params.append('minPrice', priceRange[0].toString());
    }
    
    if (priceRange[1] < 30000000) {
      params.append('maxPrice', priceRange[1].toString());
    }
    
    router.push(`/listings?${params.toString()}`);
  };
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Количество комнат</h3>
            <div className="flex flex-wrap gap-2">
              {['studio', '1', '2', '3', '4+'].map((value) => (
                <Button
                  key={value}
                  variant={rooms.includes(value) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleRoomToggle(value)}
                >
                  {value === 'studio' ? 'Студия' : `${value} комн.`}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-sm font-medium mb-3">Цена, ₽</h3>
            <div className="px-2">
              <Slider
                min={0}
                max={30000000}
                step={100000}
                value={priceRange}
                onValueChange={setPriceRange}
              />
              <div className="flex justify-between mt-2 text-sm text-secondary-500">
                <span>{formatPrice(priceRange[0])} ₽</span>
                <span>{formatPrice(priceRange[1])} ₽</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <Tabs defaultValue="all">
            <TabsList className="w-full grid grid-cols-3 mb-4">
              <TabsTrigger value="all">Все</TabsTrigger>
              <TabsTrigger value="new">Новые</TabsTrigger>
              <TabsTrigger value="special">Спецпредложения</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <Button onClick={handleSearch} className="w-full">
            Показать результаты
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

### Секция с картой

Компонент `MapSection` отображает интерактивную карту с объектами.

```tsx
// src/components/sections/MapSection.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import Map, { MapMarker } from '@/components/map/Map';
import Cluster from '@/components/map/Cluster';
import { Card, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ProjectSummary } from '@/types';

export default function MapSection() {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects?limit=50');
        const data = await response.json();
        setProjects(data.data || []);
        
        // Создаем маркеры из проектов
        const projectMarkers = data.data
          .filter((project: ProjectSummary) => project.latitude && project.longitude)
          .map((project: ProjectSummary) => ({
            id: project.id,
            position: [project.latitude, project.longitude] as [number, number],
            title: project.name,
            popup: `<strong>${project.name}</strong><br>${project.address}`,
            type: 'project',
            project,
          }));
        
        setMarkers(projectMarkers);
      } catch (error) {
        console.error('Error fetching projects for map:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchProjects();
  }, []);
  
  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
  };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="h-96 rounded-lg overflow-hidden">
          {isLoading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <Map
              center={[55.755826, 37.6173]} // Москва
              zoom={10}
              markers={markers}
              onMarkerClick={handleMarkerClick}
              className="h-full"
            >
              <Cluster markers={markers} onMarkerClick={handleMarkerClick} />
            </Map>
          )}
        </div>
      </div>
      
      <div>
        <Card className="h-full">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">
              {selectedMarker
                ? 'Информация о ЖК'
                : 'Выберите объект на карте'}
            </h3>
            
            {selectedMarker ? (
              <div>
                <h4 className="text-lg font-medium mb-2">
                  {selectedMarker.title}
                </h4>
                
                {selectedMarker.project && (
                  <>
                    <p className="text-secondary-600 mb-2">
                      {selectedMarker.project.address}
                    </p>
                    
                    <p className="text-sm text-secondary-500 mb-2">
                      Застройщик: {selectedMarker.project.developerName}
                    </p>
                    
                    {selectedMarker.project.minPrice && (
                      <p className="font-semibold mb-4">
                        от {selectedMarker.project.minPrice.toLocaleString('ru-RU')} ₽
                      </p>
                    )}
                    
                    <Link href={`/projects/${selectedMarker.project.id}`}>
                      <Button className="w-full">Подробнее о ЖК</Button>
                    </Link>
                  </>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-secondary-500 mb-4">
                  Нажмите на маркер на карте, чтобы увидеть информацию о жилом комплексе
                </p>
                
                <Link href="/projects">
                  <Button variant="outline">Все новостройки</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

### Витрина премиальных проектов

Компонент `FeaturedProjects` отображает избранные проекты на главной странице.

```tsx
// src/components/sections/FeaturedProjects.tsx
import { ProjectCard } from '@/components/project/ProjectCard';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { getFeaturedProjects } from '@/lib/api/projects';

export default async function FeaturedProjects() {
  const projects = await getFeaturedProjects();
  
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      
      <div className="text-center">
        <Link href="/projects">
          <Button variant="outline" size="lg">
            Смотреть все новостройки
          </Button>
        </Link>
      </div>
    </div>
  );
}
```

### Функция для получения премиальных проектов

```typescript
// src/lib/api/projects.ts
import prisma from '@/lib/prisma';

export async function getFeaturedProjects(limit = 3) {
  try {
    const projects = await prisma.project.findMany({
      where: {
        // Здесь можно добавить условия для выбора премиальных проектов
        // Например, по цене, статусу или специальному флагу
      },
      orderBy: {
        // Сортировка по релевантности или другим параметрам
        createdAt: 'desc',
      },
      take: limit,
      include: {
        developer: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    
    // Преобразуем данные для фронтенда
    return projects.map((project) => ({
      id: project.id,
      name: project.name,
      address: project.address,
      status: project.status,
      completionDate: project.completionDate,
      minPrice: await getMinPriceForProject(project.id),
      developerId: project.developerId,
      developerName: project.developer.name,
      latitude: project.latitude,
      longitude: project.longitude,
      mainImage: project.images ? (project.images as any)[0] : null,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt,
    }));
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    return [];
  }
}

async function getMinPriceForProject(projectId: number) {
  const listing = await prisma.listing.findFirst({
    where: {
      projectId,
      status: 'available',
    },
    orderBy: {
      price: 'asc',
    },
    select: {
      price: true,
    },
  });
  
  return listing?.price || null;
}
```

## Компоненты UI для главной страницы

### Slider

Компонент `Slider` для выбора диапазона цен.

```tsx
// src/components/ui/Slider.tsx
'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  formatLabel?: (value: number) => string;
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, formatLabel, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex w-full touch-none select-none items-center',
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary-200 dark:bg-secondary-700">
      <SliderPrimitive.Range className="absolute h-full bg-primary-600 dark:bg-primary-500" />
    </SliderPrimitive.Track>
    {props.value?.map((value, i) => (
      <SliderPrimitive.Thumb
        key={i}
        className="block h-5 w-5 rounded-full border-2 border-primary-600 bg-white ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-primary-500 dark:bg-secondary-950 dark:ring-offset-secondary-950 dark:focus-visible:ring-primary-500"
        aria-label={`Thumb ${i + 1}`}
      >
        {formatLabel && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-secondary-800 px-2 py-1 text-xs text-white">
            {formatLabel(value)}
          </div>
        )}
      </SliderPrimitive.Thumb>
    ))}
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
```

### Tabs

Компонент `Tabs` для переключения между категориями.

```tsx
// src/components/ui/Tabs.tsx
'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'inline-flex h-10 items-center justify-center rounded-md bg-secondary-100 p-1 text-secondary-500 dark:bg-secondary-800 dark:text-secondary-400',
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-primary-600 data-[state=active]:shadow-sm dark:ring-offset-secondary-950 dark:focus-visible:ring-primary-500 dark:data-[state=active]:bg-secondary-950 dark:data-[state=active]:text-primary-500',
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:ring-offset-secondary-950 dark:focus-visible:ring-primary-500',
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
```

### Skeleton

Компонент `Skeleton` для отображения загрузки.

```tsx
// src/components/ui/Skeleton.tsx
import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-secondary-200 dark:bg-secondary-800', className)}
      {...props}
    />
  );
}
```

## Интеграция с API

### API для получения проектов

```typescript
// src/app/api/projects/route.ts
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
    
    // Получение минимальных цен для проектов
    const projectsWithMinPrice = await Promise.all(
      data.map(async (project) => {
        const minPrice = await getMinPriceForProject(project.id);
        return {
          ...project,
          minPrice,
        };
      })
    );
    
    // Получение фасетов для фильтрации
    const facets = await getProjectsFacets(where);
    
    return NextResponse.json({
      data: projectsWithMinPrice,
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

async function getMinPriceForProject(projectId: number) {
  const listing = await prisma.listing.findFirst({
    where: {
      projectId,
      status: 'available',
    },
    orderBy: {
      price: 'asc',
    },
    select: {
      price: true,
    },
  });
  
  return listing?.price || null;
}

async function getProjectsFacets(where: any) {
  // Реализация получения фасетов
  // ...
  return {};
}
```

### Функция для построения запроса

```typescript
// src/lib/search/index.ts
export function buildProjectsQuery({
  developerId,
  status,
  minPrice,
  maxPrice,
  rooms,
  bbox,
  sort,
  query,
}: {
  developerId?: number;
  status?: string | null;
  minPrice?: number;
  maxPrice?: number;
  rooms?: number[];
  bbox?: number[];
  sort?: string;
  query?: string | null;
}) {
  const where: any = {};
  let orderBy: any = {};
  
  // Фильтр по застройщику
  if (developerId) {
    where.developerId = developerId;
  }
  
  // Фильтр по статусу
  if (status) {
    where.status = status;
  }
  
  // Фильтр по цене
  if (minPrice || maxPrice) {
    where.listings = {
      some: {
        AND: [
          minPrice ? { price: { gte: minPrice } } : {},
          maxPrice ? { price: { lte: maxPrice } } : {},
        ],
      },
    };
  }
  
  // Фильтр по комнатам
  if (rooms && rooms.length > 0) {
    where.listings = {
      ...where.listings,
      some: {
        ...where.listings?.some,
        rooms: { in: rooms },
      },
    };
  }
  
  // Фильтр по географическому положению
  if (bbox && bbox.length === 4) {
    const [minLat, minLng, maxLat, maxLng] = bbox;
    where.AND = [
      { latitude: { gte: minLat } },
      { latitude: { lte: maxLat } },
      { longitude: { gte: minLng } },
      { longitude: { lte: maxLng } },
    ];
  }
  
  // Полнотекстовый поиск
  if (query) {
    where.OR = [
      { name: { contains: query, mode: 'insensitive' } },
      { address: { contains: query, mode: 'insensitive' } },
      { description: { contains: query, mode: 'insensitive' } },
      { developer: { name: { contains: query, mode: 'insensitive' } } },
    ];
  }
  
  // Сортировка
  switch (sort) {
    case 'price_asc':
      orderBy = { listings: { _min: { price: 'asc' } } };
      break;
    case 'price_desc':
      orderBy = { listings: { _min: { price: 'desc' } } };
      break;
    case 'date_asc':
      orderBy = { createdAt: 'asc' };
      break;
    case 'date_desc':
      orderBy = { createdAt: 'desc' };
      break;
    case 'relevance':
    default:
      // Если есть поисковый запрос, сортируем по релевантности
      if (query) {
        // Здесь можно реализовать более сложную логику сортировки по релевантности
        orderBy = { name: 'asc' };
      } else {
        orderBy = { createdAt: 'desc' };
      }
      break;
  }
  
  return { where, orderBy };
}
```

## Стили и адаптивность

Главная страница адаптирована для различных устройств:

- **Мобильные устройства**: Компоненты отображаются в одну колонку
- **Планшеты**: Компоненты отображаются в две колонки
- **Десктопы**: Компоненты отображаются в три колонки

Для адаптивности используются классы Tailwind CSS:

- `container` - для центрирования контента
- `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` - для адаптивной сетки
- `flex flex-col md:flex-row` - для адаптивного расположения элементов

## Оптимизация производительности

Для оптимизации производительности главной страницы используются:

1. **Suspense и Streaming** - для постепенной загрузки контента
2. **Skeleton** - для отображения загрузки
3. **Серверные компоненты** - для уменьшения размера JavaScript на клиенте
4. **Оптимизация изображений** - с использованием компонента `Image` из Next.js
5. **Пагинация и ограничение количества элементов** - для уменьшения нагрузки на сервер

## Заключение

Реализация главной страницы B2C-агрегатора новостроек включает в себя поисковую строку с автодополнением, экспресс-фильтры, интерактивную карту и витрину премиальных проектов. Страница оптимизирована для различных устройств и обеспечивает хорошую производительность благодаря использованию современных технологий Next.js.