'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useFavorites } from '@/hooks/useFavorites'

export default function FavoritesPage() {
  const { favorites, removeFavorite, clearAll, isLoading } = useFavorites()
  const [activeTab, setActiveTab] = useState<'all' | 'projects' | 'listings'>('all')

  const filteredFavorites = favorites.filter(item => {
    if (activeTab === 'all') return true
    if (activeTab === 'projects') return item.type === 'project'
    if (activeTab === 'listings') return item.type === 'listing'
    return true
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽'
  }

  const getRoomLabel = (rooms: number) => {
    if (rooms === 0) return 'Студия'
    if (rooms === 1) return '1-комн.'
    if (rooms === 2) return '2-комн.'
    if (rooms === 3) return '3-комн.'
    return rooms + '-комн.'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary-600">
              Агрегатор Новостроек
            </Link>
            <nav className="flex items-center space-x-6">
              <Link href="/projects" className="text-gray-700 hover:text-primary-600 transition-colors">
                Проекты
              </Link>
              <Link href="/listings" className="text-gray-700 hover:text-primary-600 transition-colors">
                Квартиры
              </Link>
              <Link href="/developers" className="text-gray-700 hover:text-primary-600 transition-colors">
                Застройщики
              </Link>
              <Link href="/favorites" className="text-primary-600 font-medium">
                Избранное
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Избранное</h1>
          {favorites.length > 0 && (
            <button
              onClick={clearAll}
              className="text-red-600 hover:text-red-700 font-medium"
            >
              Очистить все
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : favorites.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Список избранного пуст</h2>
            <p className="text-gray-600 mb-6">
              Добавляйте понравившиеся проекты и квартиры в избранное, чтобы не потерять их
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/projects"
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Смотреть проекты
              </Link>
              <Link
                href="/listings"
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Смотреть квартиры
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="bg-white rounded-lg shadow mb-6">
              <nav className="flex border-b">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-6 py-3 font-medium transition-colors ${
                    activeTab === 'all'
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Все ({favorites.length})
                </button>
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`px-6 py-3 font-medium transition-colors ${
                    activeTab === 'projects'
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Проекты ({favorites.filter(f => f.type === 'project').length})
                </button>
                <button
                  onClick={() => setActiveTab('listings')}
                  className={`px-6 py-3 font-medium transition-colors ${
                    activeTab === 'listings'
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Квартиры ({favorites.filter(f => f.type === 'listing').length})
                </button>
              </nav>
            </div>

            {/* Favorites Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFavorites.map((item) => (
                <div key={`${item.type}-${item.id}`} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="h-48 bg-gray-300 relative">
                    <button
                      onClick={() => removeFavorite(item.id, item.type)}
                      className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                    >
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </button>
                    {item.type === 'listing' && item.roomCount !== undefined && (
                      <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 rounded">
                        <span className="font-medium">{getRoomLabel(item.roomCount)}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    {item.address && (
                      <p className="text-gray-600 mb-4">{item.address}</p>
                    )}
                    
                    {item.type === 'project' ? (
                      <div className="flex justify-between items-center">
                        {item.price && (
                          <span className="text-sm text-gray-500">
                            от {(item.price / 1000000).toFixed(1)} млн ₽
                          </span>
                        )}
                        <Link
                          href={`/project/${item.id}`}
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          Подробнее →
                        </Link>
                      </div>
                    ) : (
                      <div>
                        {item.area && (
                          <p className="text-sm text-gray-600 mb-2">{item.area} м²</p>
                        )}
                        <div className="flex justify-between items-center">
                          {item.price && (
                            <span className="text-lg font-bold text-primary-600">
                              {formatPrice(item.price)}
                            </span>
                          )}
                          <Link
                            href={`/listing/${item.id}`}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                          >
                            Подробнее →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}