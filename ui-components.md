# Компоненты пользовательского интерфейса для B2C-агрегатора новостроек

В этом документе описаны компоненты пользовательского интерфейса для B2C-агрегатора новостроек. Компоненты разработаны с использованием React и Tailwind CSS.

## Общая структура компонентов

Компоненты пользовательского интерфейса организованы в следующие категории:

1. **UI компоненты** - базовые компоненты интерфейса
2. **Компоненты карты** - компоненты для работы с картой
3. **Компоненты поиска** - компоненты для поиска и автодополнения
4. **Компоненты фильтров** - компоненты для фильтрации данных
5. **Компоненты проекта** - компоненты для отображения информации о проектах
6. **Компоненты квартиры** - компоненты для отображения информации о квартирах
7. **Компоненты админки** - компоненты для административной панели
8. **Компоненты layout** - компоненты для общей структуры страниц

## UI компоненты

### Button

Компонент кнопки с различными вариантами стилей.

```tsx
// src/components/ui/Button.tsx
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-primary-600 text-white hover:bg-primary-700',
        secondary: 'bg-secondary-200 text-secondary-800 hover:bg-secondary-300',
        outline: 'border border-primary-600 text-primary-600 hover:bg-primary-50',
        ghost: 'hover:bg-secondary-100 text-secondary-800',
        link: 'text-primary-600 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
```

### Card

Компонент карточки для отображения информации.

```tsx
// src/components/ui/Card.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverable = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden',
          hoverable && 'transition-shadow hover:shadow-lg',
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('p-6 border-b border-secondary-200 dark:border-secondary-700', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-xl font-semibold leading-none tracking-tight', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-secondary-500 dark:text-secondary-400', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('p-6 border-t border-secondary-200 dark:border-secondary-700', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
```

### Input

Компонент поля ввода.

```tsx
// src/components/ui/Input.tsx
import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="relative">
        <input
          className={cn(
            'flex h-10 w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-sm placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 dark:border-secondary-700 dark:bg-secondary-900 dark:text-secondary-50 dark:placeholder:text-secondary-500',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };
```

### Select

Компонент выпадающего списка.

```tsx
// src/components/ui/Select.tsx
import React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Array<{ value: string; label: string }>;
  error?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, error, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          className={cn(
            'flex h-10 w-full rounded-md border border-secondary-300 bg-white px-3 py-2 text-sm placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 dark:border-secondary-700 dark:bg-secondary-900 dark:text-secondary-50 dark:placeholder:text-secondary-500',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          ref={ref}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="mt-1 text-xs text-red-500">{error}</p>
        )}
      </div>
    );
  }
);
Select.displayName = 'Select';

export { Select };
```

### Checkbox

Компонент чекбокса.

```tsx
// src/components/ui/Checkbox.tsx
import React from 'react';
import { cn } from '@/lib/utils';

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          className={cn(
            'h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500 dark:border-secondary-700 dark:bg-secondary-900',
            className
          )}
          ref={ref}
          {...props}
        />
        {label && (
          <label
            htmlFor={props.id}
            className="text-sm font-medium text-secondary-700 dark:text-secondary-300"
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);
Checkbox.displayName = 'Checkbox';

export { Checkbox };
```

### Modal

Компонент модального окна.

```tsx
// src/components/ui/Modal.tsx
'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel
                className={cn(
                  'w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-xl transition-all dark:bg-secondary-800',
                  className
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  {title && (
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-secondary-900 dark:text-secondary-100"
                    >
                      {title}
                    </Dialog.Title>
                  )}
                  <button
                    type="button"
                    className="rounded-md bg-white text-secondary-400 hover:text-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-secondary-800 dark:text-secondary-500 dark:hover:text-secondary-400"
                    onClick={onClose}
                  >
                    <span className="sr-only">Close</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
                {children}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
```

## Компоненты карты

### Map

Основной компонент карты с использованием Leaflet.

```tsx
// src/components/map/Map.tsx
'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { cn } from '@/lib/utils';

// Fix for Leaflet marker icons
useEffect(() => {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: '/images/marker-icon-2x.png',
    iconUrl: '/images/marker-icon.png',
    shadowUrl: '/images/marker-shadow.png',
  });
}, []);

export interface MapMarker {
  id: number;
  position: [number, number];
  title: string;
  popup?: string;
  type?: 'project' | 'building';
}

interface MapProps {
  center: [number, number];
  zoom: number;
  markers?: MapMarker[];
  className?: string;
  onMarkerClick?: (marker: MapMarker) => void;
  onBoundsChange?: (bounds: L.LatLngBounds) => void;
}

function BoundsUpdater({ onBoundsChange }: { onBoundsChange?: (bounds: L.LatLngBounds) => void }) {
  const map = useMap();
  
  useEffect(() => {
    if (!onBoundsChange) return;
    
    const handleMoveEnd = () => {
      onBoundsChange(map.getBounds());
    };
    
    map.on('moveend', handleMoveEnd);
    
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, onBoundsChange]);
  
  return null;
}

export default function Map({ 
  center, 
  zoom, 
  markers = [], 
  className,
  onMarkerClick,
  onBoundsChange
}: MapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className={cn('h-96 bg-secondary-100', className)} />;
  }

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className={cn('h-96', className)}
      style={{ height: '100%', width: '100%', minHeight: '400px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((marker) => (
        <Marker 
          key={marker.id} 
          position={marker.position}
          eventHandlers={{
            click: () => onMarkerClick && onMarkerClick(marker),
          }}
        >
          <Popup>{marker.popup || marker.title}</Popup>
        </Marker>
      ))}
      {onBoundsChange && <BoundsUpdater onBoundsChange={onBoundsChange} />}
    </MapContainer>
  );
}
```

### Cluster

Компонент для кластеризации маркеров на карте.

```tsx
// src/components/map/Cluster.tsx
'use client';

import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { MapMarker } from './Map';

interface ClusterProps {
  markers: MapMarker[];
  onMarkerClick?: (marker: MapMarker) => void;
}

export default function Cluster({ markers, onMarkerClick }: ClusterProps) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Create marker cluster group
    const markerClusterGroup = L.markerClusterGroup({
      chunkedLoading: true,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      maxClusterRadius: 50,
    });

    // Add markers to cluster group
    markers.forEach((marker) => {
      const leafletMarker = L.marker(marker.position)
        .bindPopup(marker.popup || marker.title);
      
      if (onMarkerClick) {
        leafletMarker.on('click', () => onMarkerClick(marker));
      }
      
      markerClusterGroup.addLayer(leafletMarker);
    });

    // Add cluster group to map
    map.addLayer(markerClusterGroup);

    return () => {
      map.removeLayer(markerClusterGroup);
    };
  }, [map, markers, onMarkerClick]);

  return null;
}
```

## Компоненты поиска

### SearchBar

Компонент поисковой строки с автодополнением.

```tsx
// src/components/search/SearchBar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Suggestion } from '@/types';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export default function SearchBar({ placeholder = 'Поиск по адресу, ЖК или застройщику', className }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length < 3) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(`/api/suggest?query=${encodeURIComponent(query)}`);
        const data = await response.json();
        setSuggestions(data.data || []);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/listings?query=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setQuery(suggestion.text);
    setShowSuggestions(false);
    
    switch (suggestion.type) {
      case 'project':
        router.push(`/projects/${suggestion.id}`);
        break;
      case 'developer':
        router.push(`/listings?developerId=${suggestion.id}`);
        break;
      case 'address':
      default:
        router.push(`/listings?query=${encodeURIComponent(suggestion.text)}`);
        break;
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex">
        <Input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder={placeholder}
          className="rounded-r-none"
        />
        <Button
          type="button"
          onClick={handleSearch}
          className="rounded-l-none"
        >
          <MagnifyingGlassIcon className="h-5 w-5" />
          <span className="sr-only">Поиск</span>
        </Button>
      </div>
      
      {showSuggestions && (query.length >= 3) && (
        <div
          ref={suggestionsRef}
          className="absolute z-10 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {isLoading ? (
            <div className="p-4 text-center text-secondary-500">Загрузка...</div>
          ) : suggestions.length > 0 ? (
            <ul className="py-1">
              {suggestions.map((suggestion) => (
                <li
                  key={`${suggestion.type}-${suggestion.id}`}
                  className="px-4 py-2 hover:bg-secondary-100 cursor-pointer"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <div className="flex items-center">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded mr-2"
                      style={{
                        backgroundColor:
                          suggestion.type === 'project'
                            ? '#e0f2fe'
                            : suggestion.type === 'developer'
                            ? '#f0fdf4'
                            : '#fef3c7',
                        color:
                          suggestion.type === 'project'
                            ? '#0369a1'
                            : suggestion.type === 'developer'
                            ? '#166534'
                            : '#92400e',
                      }}
                    >
                      {suggestion.type === 'project'
                        ? 'ЖК'
                        : suggestion.type === 'developer'
                        ? 'Застройщик'
                        : 'Адрес'}
                    </span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: suggestion.highlight || suggestion.text,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            query.length >= 3 && (
              <div className="p-4 text-center text-secondary-500">
                Ничего не найдено
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
```

## Компоненты фильтров

### FilterPanel

Компонент панели фильтров.

```tsx
// src/components/filters/FilterPanel.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import PriceFilter from './PriceFilter';
import RoomsFilter from './RoomsFilter';
import AreaFilter from './AreaFilter';
import DeveloperFilter from './DeveloperFilter';
import StatusFilter from './StatusFilter';

interface FilterPanelProps {
  facets?: any;
  className?: string;
}

export default function FilterPanel({ facets, className }: FilterPanelProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [filters, setFilters] = useState({
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rooms: searchParams.get('rooms')?.split(',') || [],
    minArea: searchParams.get('minArea') || '',
    maxArea: searchParams.get('maxArea') || '',
    developerId: searchParams.get('developerId') || '',
    status: searchParams.get('status') || '',
  });
  
  const handleFilterChange = (name: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const applyFilters = () => {
    const params = new URLSearchParams();
    
    // Add current search params except filters
    searchParams.forEach((value, key) => {
      if (!['minPrice', 'maxPrice', 'rooms', 'minArea', 'maxArea', 'developerId', 'status'].includes(key)) {
        params.append(key, value);
      }
    });
    
    // Add filters
    if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.rooms.length > 0) params.append('rooms', filters.rooms.join(','));
    if (filters.minArea) params.append('minArea', filters.minArea.toString());
    if (filters.maxArea) params.append('maxArea', filters.maxArea.toString());
    if (filters.developerId) params.append('developerId', filters.developerId.toString());
    if (filters.status) params.append('status', filters.status);
    
    // Navigate to the same page with new params
    router.push(`?${params.toString()}`);
  };
  
  const resetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      rooms: [],
      minArea: '',
      maxArea: '',
      developerId: '',
      status: '',
    });
    
    const params = new URLSearchParams();
    
    // Add current search params except filters
    searchParams.forEach((value, key) => {
      if (!['minPrice', 'maxPrice', 'rooms', 'minArea', 'maxArea', 'developerId', 'status'].includes(key)) {
        params.append(key, value);
      }
    });
    
    router.push(`?${params.toString()}`);
  };
  
  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="space-y-4">
          <PriceFilter
            minPrice={filters.minPrice}
            maxPrice={filters.maxPrice}
            priceRanges={facets?.priceRanges}
            onChange={(min, max) => {
              handleFilterChange('minPrice', min);
              handleFilterChange('maxPrice', max);
            }}
          />
          
          <RoomsFilter
            selectedRooms={filters.rooms}
            roomsFacets={facets?.rooms}
            onChange={(rooms) => handleFilterChange('rooms', rooms)}
          />
          
          <AreaFilter
            minArea={filters.minArea}
            maxArea={filters.maxArea}
            areaRanges={facets?.areaRanges}
            onChange={(min, max) => {
              handleFilterChange('minArea', min);
              handleFilterChange('maxArea', max);
            }}
          />
          
          <DeveloperFilter
            selectedDeveloperId={filters.developerId}
            developers={facets?.developers}
            onChange={(id) => handleFilterChange('developerId', id)}
          />
          
          <StatusFilter
            selectedStatus={filters.status}
            statuses={facets?.statuses}
            onChange={(status) => handleFilterChange('status', status)}
          />
          
          <div className="flex space-x-2 pt-2">
            <Button onClick={applyFilters} className="flex-1">
              Применить
            </Button>
            <Button
              variant="secondary"
              onClick={resetFilters}
              className="flex-1"
            >
              Сбросить
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

## Компоненты проекта

### ProjectCard

Компонент карточки проекта.

```tsx
// src/components/project/ProjectCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { formatPrice } from '@/lib/utils/formatters';
import { ProjectSummary } from '@/types';

interface ProjectCardProps {
  project: ProjectSummary;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className={`h-full transition-shadow hover:shadow-lg ${className}`}>
        <div className="relative h-48 w-full">
          <Image
            src={project.mainImage || '/images/placeholder-project.jpg'}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover rounded-t-lg"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <h3 className="text-white font-semibold text-lg">{project.name}</h3>
            <p className="text-white/90 text-sm">{project.address}</p>
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-secondary-500">
              {project.developerName}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              project.status === 'completed'
                ? 'bg-green-100 text-green-800'
                : project.status === 'under_construction'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-blue-100 text-blue-800'
            }`}>
              {project.status === 'completed'
                ? 'Сдан'
                : project.status === 'under_construction'
                ? 'Строится'
                : 'Планируется'}
            </span>
          </div>
          
          {project.completionDate && (
            <p className="text-sm text-secondary-600 mb-2">
              Срок сдачи: {new Date(project.completionDate).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long' })}
            </p>
          )}
          
          {project.minPrice && (
            <p className="font-semibold text-lg">
              от {formatPrice(project.minPrice)} ₽
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
```

## Компоненты квартиры

### ListingCard

Компонент карточки квартиры.

```tsx
// src/components/listing/ListingCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { formatPrice } from '@/lib/utils/formatters';
import { ListingSummary } from '@/types';
import { useFavorites } from '@/lib/hooks/useFavorites';

interface ListingCardProps {
  listing: ListingSummary;
  className?: string;
  showInModal?: (id: number) => void;
}

export default function ListingCard({ listing, className, showInModal }: ListingCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(listing.id);
  };
  
  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (showInModal) {
      showInModal(listing.id);
    } else {
      window.location.href = `/listings/${listing.id}`;
    }
  };
  
  return (
    <Card 
      className={`h-full transition-shadow hover:shadow-lg cursor-pointer ${className}`}
      onClick={handleCardClick}
    >
      <div className="relative h-48 w-full">
        <Image
          src={listing.mainImage || '/images/placeholder-listing.jpg'}
          alt={`${listing.rooms}-комнатная квартира ${listing.area} м²`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover rounded-t-lg"
        />
        <button
          className="absolute top-2 right-2 p-1 bg-white/80 rounded-full hover:bg-white"
          onClick={handleFavoriteClick}
        >
          {isFavorite(listing.id) ? (
            <HeartIconSolid className="h-6 w-6 text-red-500" />
          ) : (
            <HeartIcon className="h-6 w-6 text-secondary-500" />
          )}
        </button>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold">
            {listing.rooms}-комн. квартира {listing.area} м²
          </h3>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            listing.status === 'available'
              ? 'bg-green-100 text-green-800'
              : listing.status === 'reserved'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {listing.status === 'available'
              ? 'Свободна'
              : listing.status === 'reserved'
              ? 'Бронь'
              : 'Продана'}
          </span>
        </div>
        
        <p className="text-sm text-secondary-600 mb-1">
          {listing.projectName}
        </p>
        
        <p className="text-sm text-secondary-500 mb-2">
          {listing.floor} этаж
        </p>
        
        <div className="flex justify-between items-center">
          <p className="font-semibold text-lg">
            {formatPrice(listing.price)} ₽
          </p>
          <p className="text-sm text-secondary-500">
            {Math.round(listing.price / listing.area).toLocaleString('ru-RU')} ₽/м²
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
```

### ListingDetail

Компонент детальной информации о квартире.

```tsx
// src/components/listing/ListingDetail.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { formatPrice } from '@/lib/utils/formatters';
import { ListingDetail as ListingDetailType } from '@/types';
import { useFavorites } from '@/lib/hooks/useFavorites';
import LeadForm from '@/components/lead/LeadForm';

interface ListingDetailProps {
  listing: ListingDetailType;
  className?: string;
}

export default function ListingDetail({ listing, className }: ListingDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [activeImage, setActiveImage] = useState(0);
  const [showLeadForm, setShowLeadForm] = useState(false);
  
  const images = listing.images?.length
    ? listing.images
    : [listing.mainImage || '/images/placeholder-listing.jpg'];
  
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}>
      <div>
        <div className="relative h-64 md:h-96 w-full mb-2 rounded-lg overflow-hidden">
          <Image
            src={images[activeImage]}
            alt={`${listing.rooms}-комнатная квартира ${listing.area} м²`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        
        {images.length > 1 && (
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={index}
                className={`relative h-16 w-16 rounded-md overflow-hidden ${
                  activeImage === index ? 'ring-2 ring-primary-500' : ''
                }`}
                onClick={() => setActiveImage(index)}
              >
                <Image
                  src={image}
                  alt={`Изображение ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
        
        {listing.layoutUrl && (
          <div className="mt-4">
            <h3 className="text-lg font-semibold mb-2">Планировка</h3>
            <div className="relative h-64 w-full rounded-lg overflow-hidden">
              <Image
                src={listing.layoutUrl}
                alt="Планировка квартиры"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
      
      <div>
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-bold">
            {listing.rooms}-комнатная квартира {listing.area} м²
          </h1>
          <button
            className="p-2 bg-white rounded-full hover:bg-secondary-100"
            onClick={() => toggleFavorite(listing.id)}
          >
            {isFavorite(listing.id) ? (
              <HeartIconSolid className="h-6 w-6 text-red-500" />
            ) : (
              <HeartIcon className="h-6 w-6 text-secondary-500" />
            )}
          </button>
        </div>
        
        <Link
          href={`/projects/${listing.projectId}`}
          className="text-primary-600 hover:underline block mb-2"
        >
          {listing.projectName}
        </Link>
        
        <div className="mb-4">
          <span className={`inline-block text-sm px-2 py-1 rounded-full ${
            listing.status === 'available'
              ? 'bg-green-100 text-green-800'
              : listing.status === 'reserved'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {listing.status === 'available'
              ? 'Свободна'
              : listing.status === 'reserved'
              ? 'Бронь'
              : 'Продана'}
          </span>
        </div>
        
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-secondary-500">Цена</p>
                <p className="font-bold text-xl">{formatPrice(listing.price)} ₽</p>
                <p className="text-sm text-secondary-500">
                  {Math.round(listing.price / listing.area).toLocaleString('ru-RU')} ₽/м²
                </p>
              </div>
              <div>
                <p className="text-sm text-secondary-500">Площадь</p>
                <p className="font-bold text-xl">{listing.area} м²</p>
              </div>
              <div>
                <p className="text-sm text-secondary-500">Этаж</p>
                <p className="font-bold text-xl">{listing.floor}</p>
              </div>
              <div>
                <p className="text-sm text-secondary-500">Тип</p>
                <p className="font-bold text-xl">
                  {listing.type === 'apartment'
                    ? 'Квартира'
                    : listing.type === 'studio'
                    ? 'Студия'
                    : listing.type === 'penthouse'
                    ? 'Пентхаус'
                    : 'Коммерческое'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {listing.features && Object.keys(listing.features).length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Характеристики</h3>
            <ul className="grid grid-cols-2 gap-2">
              {Object.entries(listing.features).map(([key, value]) => (
                <li key={key} className="flex items-start">
                  <span className="text-secondary-500 mr-2">•</span>
                  <span>
                    <span className="text-secondary-500">{key}: </span>
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {listing.status === 'available' && (
          <div className="flex flex-col space-y-2">
            <Button onClick={() => setShowLeadForm(true)}>
              Оставить заявку
            </Button>
            <Button variant="outline" onClick={() => toggleFavorite(listing.id)}>
              {isFavorite(listing.id) ? 'Удалить из избранного' : 'Добавить в избранное'}
            </Button>
          </div>
        )}
        
        {showLeadForm && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Оставить заявку</h3>
            <LeadForm listingId={listing.id} onSuccess={() => setShowLeadForm(false)} />
          </div>
        )}
      </div>
    </div>
  );
}
```

## Компоненты layout

### Header

Компонент шапки сайта.

```tsx
// src/components/layout/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Bars3Icon, XMarkIcon, HeartIcon, UserIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Главная', href: '/' },
  { name: 'Новостройки', href: '/projects' },
  { name: 'Квартиры', href: '/listings' },
  { name: 'Застройщики', href: '/developers' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  
  return (
    <header className="bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Агрегатор новостроек</span>
            <Image
              src="/images/logo.svg"
              alt="Логотип"
              width={120}
              height={40}
              className="h-8 w-auto"
            />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-secondary-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Открыть меню</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'text-sm font-semibold leading-6',
                pathname === item.href
                  ? 'text-primary-600'
                  : 'text-secondary-900 hover:text-primary-600'
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
          <Link href="/favorites">
            <Button variant="ghost" size="icon">
              <HeartIcon className="h-5 w-5" />
              <span className="sr-only">Избранное</span>
            </Button>
          </Link>
          <Link href="/admin">
            <Button variant="ghost" size="icon">
              <UserIcon className="h-5 w-5" />
              <span className="sr-only">Админ</span>
            </Button>
          </Link>
        </div>
      </nav>
      
      {/* Mobile menu */}
      <div className={`lg:hidden ${mobileMenuOpen ? 'fixed inset-0 z-50' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/20" onClick={() => setMobileMenuOpen(false)} />
        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-secondary-900/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Агрегатор новостроек</span>
              <Image
                src="/images/logo.svg"
                alt="Логотип"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-secondary-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Закрыть меню</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-secondary-500/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      '-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7',
                      pathname === item.href
                        ? 'bg-secondary-50 text-primary-600'
                        : 'text-secondary-900 hover:bg-secondary-50'
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6 flex gap-4">
                <Link href="/favorites" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    <HeartIcon className="h-5 w-5 mr-2" />
                    Избранное
                  </Button>
                </Link>
                <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Админ
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
```

### Footer

Компонент подвала сайта.

```tsx
// src/components/layout/Footer.tsx
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo-white.svg"
                alt="Логотип"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm text-secondary-300">
              B2C-агрегатор новостроек с интуитивной навигацией, удобным поиском и современным интерфейсом
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-secondary-100 tracking-wider uppercase">
              Навигация
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" className="text-secondary-300 hover:text-white">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-secondary-300 hover:text-white">
                  Новостройки
                </Link>
              </li>
              <li>
                <Link href="/listings" className="text-secondary-300 hover:text-white">
                  Квартиры
                </Link>
              </li>
              <li>
                <Link href="/developers" className="text-secondary-300 hover:text-white">
                  Застройщики
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-secondary-100 tracking-wider uppercase">
              Информация
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-secondary-300 hover:text-white">
                  О проекте
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-300 hover:text-white">
                  Условия использования
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-300 hover:text-white">
                  Политика конфиденциальности
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-300 hover:text-white">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-secondary-100 tracking-wider uppercase">
              Контакты
            </h3>
            <ul className="mt-4 space-y-2">
              <li className="text-secondary-300">
                Телефон: +7 (123) 456-78-90
              </li>
              <li className="text-secondary-300">
                Email: info@realestate-aggregator.com
              </li>
              <li className="text-secondary-300">
                Адрес: г. Москва, ул. Примерная, д. 123
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t border-secondary-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-secondary-400">
            &copy; {new Date().getFullYear()} Агрегатор новостроек. Все права защищены.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-secondary-400 hover:text-secondary-300">
              <span className="sr-only">Facebook</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-secondary-400 hover:text-secondary-300">
              <span className="sr-only">Instagram</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-secondary-400 hover:text-secondary-300">
              <span className="sr-only">Twitter</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

## Заключение

Данные компоненты пользовательского интерфейса обеспечивают основу для создания B2C-агрегатора новостроек. Компоненты разработаны с использованием React и Tailwind CSS, что обеспечивает современный и адаптивный интерфейс. Компоненты организованы по функциональности, что облегчает их использование и поддержку.