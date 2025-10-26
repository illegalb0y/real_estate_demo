// Утилиты для работы с избранным в localStorage

const FAVORITES_KEY = 'realestate_favorites'

export interface FavoriteItem {
  id: string
  type: 'project' | 'listing'
  name: string
  address?: string
  price?: number
  area?: number
  roomCount?: number
  image?: string
  addedAt: string
}

// Получить все избранные элементы
export function getFavorites(): FavoriteItem[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(FAVORITES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error)
    return []
  }
}

// Добавить в избранное
export function addToFavorites(item: Omit<FavoriteItem, 'addedAt'>): void {
  try {
    const favorites = getFavorites()
    const exists = favorites.some(f => f.id === item.id && f.type === item.type)
    
    if (!exists) {
      const newItem: FavoriteItem = {
        ...item,
        addedAt: new Date().toISOString()
      }
      favorites.push(newItem)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
      
      // Dispatch custom event for real-time updates
      window.dispatchEvent(new CustomEvent('favoritesChanged', { 
        detail: { action: 'add', item: newItem } 
      }))
    }
  } catch (error) {
    console.error('Error adding to favorites:', error)
  }
}

// Удалить из избранного
export function removeFromFavorites(id: string, type: 'project' | 'listing'): void {
  try {
    const favorites = getFavorites()
    const filtered = favorites.filter(f => !(f.id === id && f.type === type))
    
    if (filtered.length !== favorites.length) {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered))
      
      // Dispatch custom event for real-time updates
      window.dispatchEvent(new CustomEvent('favoritesChanged', { 
        detail: { action: 'remove', id, type } 
      }))
    }
  } catch (error) {
    console.error('Error removing from favorites:', error)
  }
}

// Проверить, находится ли элемент в избранном
export function isFavorite(id: string, type: 'project' | 'listing'): boolean {
  const favorites = getFavorites()
  return favorites.some(f => f.id === id && f.type === type)
}

// Очистить все избранное
export function clearFavorites(): void {
  try {
    localStorage.removeItem(FAVORITES_KEY)
    window.dispatchEvent(new CustomEvent('favoritesChanged', { 
      detail: { action: 'clear' } 
    }))
  } catch (error) {
    console.error('Error clearing favorites:', error)
  }
}

// Получить количество элементов в избранном
export function getFavoritesCount(): number {
  return getFavorites().length
}

// Получить избранные проекты
export function getFavoriteProjects(): FavoriteItem[] {
  return getFavorites().filter(f => f.type === 'project')
}

// Получить избранные квартиры
export function getFavoriteListings(): FavoriteItem[] {
  return getFavorites().filter(f => f.type === 'listing')
}