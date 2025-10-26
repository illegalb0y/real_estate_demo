'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  FavoriteItem,
  getFavorites,
  addToFavorites,
  removeFromFavorites,
  isFavorite,
  clearFavorites,
  getFavoritesCount
} from '@/lib/favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load favorites on mount
  useEffect(() => {
    setFavorites(getFavorites())
    setIsLoading(false)
  }, [])

  // Listen for favorites changes
  useEffect(() => {
    const handleFavoritesChange = () => {
      setFavorites(getFavorites())
    }

    window.addEventListener('favoritesChanged', handleFavoritesChange)
    return () => {
      window.removeEventListener('favoritesChanged', handleFavoritesChange)
    }
  }, [])

  // Add to favorites
  const addFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
    addToFavorites(item)
  }, [])

  // Remove from favorites
  const removeFavorite = useCallback((id: string, type: 'project' | 'listing') => {
    removeFromFavorites(id, type)
  }, [])

  // Toggle favorite
  const toggleFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
    if (isFavorite(item.id, item.type)) {
      removeFromFavorites(item.id, item.type)
    } else {
      addToFavorites(item)
    }
  }, [])

  // Check if item is favorite
  const checkIsFavorite = useCallback((id: string, type: 'project' | 'listing') => {
    return isFavorite(id, type)
  }, [])

  // Clear all favorites
  const clearAll = useCallback(() => {
    clearFavorites()
  }, [])

  return {
    favorites,
    isLoading,
    count: favorites.length,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite: checkIsFavorite,
    clearAll
  }
}

// Hook for single favorite item
export function useFavoriteItem(id: string, type: 'project' | 'listing') {
  const [isFav, setIsFav] = useState(false)

  useEffect(() => {
    setIsFav(isFavorite(id, type))
  }, [id, type])

  useEffect(() => {
    const handleFavoritesChange = (event: CustomEvent) => {
      const { detail } = event
      if (
        (detail.action === 'add' || detail.action === 'remove') &&
        detail.id === id &&
        detail.type === type
      ) {
        setIsFav(isFavorite(id, type))
      } else if (detail.action === 'clear') {
        setIsFav(false)
      }
    }

    window.addEventListener('favoritesChanged', handleFavoritesChange as EventListener)
    return () => {
      window.removeEventListener('favoritesChanged', handleFavoritesChange as EventListener)
    }
  }, [id, type])

  return isFav
}