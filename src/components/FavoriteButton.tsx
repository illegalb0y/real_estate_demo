'use client'

import { useFavoriteItem } from '@/hooks/useFavorites'
import { addToFavorites, removeFromFavorites } from '@/lib/favorites'

interface FavoriteButtonProps {
  id: string
  type: 'project' | 'listing'
  item: {
    name: string
    address?: string
    price?: number
    area?: number
    roomCount?: number
    image?: string
  }
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function FavoriteButton({ 
  id, 
  type, 
  item, 
  className = '', 
  size = 'md' 
}: FavoriteButtonProps) {
  const isFavorite = useFavoriteItem(id, type)

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isFavorite) {
      removeFromFavorites(id, type)
    } else {
      addToFavorites({
        id,
        type,
        name: item.name,
        address: item.address,
        price: item.price,
        area: item.area,
        roomCount: item.roomCount,
        image: item.image,
      })
    }
  }

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  const iconSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  return (
    <button
      onClick={handleToggle}
      className={`
        flex items-center justify-center rounded-full transition-all duration-200
        ${sizeClasses[size]}
        ${isFavorite 
          ? 'bg-red-50 hover:bg-red-100' 
          : 'bg-white/90 hover:bg-white'
        }
        ${className}
      `}
      aria-label={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
    >
      {isFavorite ? (
        <svg 
          className={`${iconSizeClasses[size]} text-red-600`} 
          fill="currentColor" 
          viewBox="0 0 20 20"
        >
          <path 
            fillRule="evenodd" 
            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" 
            clipRule="evenodd" 
          />
        </svg>
      ) : (
        <svg 
          className={`${iconSizeClasses[size]} text-gray-600`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
          />
        </svg>
      )}
    </button>
  )
}