'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface Listing {
  id: string
  buildingId: string
  projectName: string
  address: string
  roomCount: number
  floor: number
  totalFloors: number
  area: number
  price: number
  pricePerMeter: number
  status: string
}

export default function ListingsPage() {
  const searchParams = useSearchParams()
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  // Filter states
  const [filters, setFilters] = useState({
    roomCount: searchParams.get('rooms') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minArea: searchParams.get('minArea') || '',
    maxArea: searchParams.get('maxArea') || '',
    search: searchParams.get('search') || '',
  })

  // Sort state
  const [sortBy, setSortBy] = useState('price')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  // Mock data for demonstration
  useEffect(() => {
    setTimeout(() => {
      setListings([
        {
          id: '1',
          buildingId: '1',
          projectName: 'ЖК "Символ"',
          address: 'Пресненский район',
          roomCount: 1,
          floor: 15,
          totalFloors: 45,
          area: 45.5,
          price: 15200000,
          pricePerMeter: 334066,
          status: 'available',
        },
        {
          id: '2',
          buildingId: '1',
          projectName: 'ЖК "Символ"',
          address: 'Пресненский район',
          roomCount: 2,
          floor: 22,
          totalFloors: 45,
          area: 78.3,
          price: 28500000,
          pricePerMeter: 364035,
          status: 'available',
        },
        {
          id: '3',
          buildingId: '2',
          projectName: 'ЖК "Сердце Столицы"',
          address: 'Хамовники',
          roomCount: 0,
          floor: 8,
          totalFloors: 25,
          area: 38.2,
          price: 22500000,
          pricePerMeter: 589005,
          status: 'available',
        },
        {
          id: '4',
          buildingId: '3',
          projectName: 'ЖК "Остоженка"',
          address: 'Остоженка',
          roomCount: 3,
          floor: 5,
          totalFloors: 12,
          area: 125.7,
          price: 85000000,
          pricePerMeter: 676156,
          status: 'available',
        },
        {
          id: '5',
          buildingId: '4',
          projectName: 'ЖК "Река"',
          address: 'Даниловский район',
          roomCount: 1,
          floor: 10,
          totalFloors: 28,
          area: 42.1,
          price: 8500000,
          pricePerMeter: 201900,
          status: 'available',
        },
        {
          id: '6',
          buildingId: '5',
          projectName: 'ЖК "Новые Черемушки"',
          address: 'Черемушки',
          roomCount: 2,
          floor: 3,
          totalFloors: 22,
          area: 65.4,
          price: 12800000,
          pricePerMeter: 195719,
          status: 'available',
        },
      ])
      setLoading(false)
    }, 500)
  }, [])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽'
  }

  const formatArea = (area: number) => {
    return area.toFixed(1) + ' м²'
  }

  const getRoomLabel = (rooms: number) => {
    if (rooms === 0) return 'Студия'
    if (rooms === 1) return '1-комн.'
    if (rooms === 2) return '2-комн.'
    if (rooms === 3) return '3-комн.'
    return rooms + '-комн.'
  }

  const filteredListings = listings
    .filter(listing => {
      if (filters.roomCount && listing.roomCount !== Number(filters.roomCount)) return false
      if (filters.minPrice && listing.price < Number(filters.minPrice)) return false
      if (filters.maxPrice && listing.price > Number(filters.maxPrice)) return false
      if (filters.minArea && listing.area < Number(filters.minArea)) return false
      if (filters.maxArea && listing.area > Number(filters.maxArea)) return false
      if (filters.search && 
          !listing.projectName.toLowerCase().includes(filters.search.toLowerCase()) &&
          !listing.address.toLowerCase().includes(filters.search.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      let aVal = a[sortBy as keyof Listing]
      let bVal = b[sortBy as keyof Listing]
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1
      } else {
        return aVal < bVal ? 1 : -1
      }
    })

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
              <Link href="/listings" className="text-primary-600 font-medium">
                Квартиры
              </Link>
              <Link href="/developers" className="text-gray-700 hover:text-primary-600 transition-colors">
                Застройщики
              </Link>
              <Link href="/favorites" className="text-gray-700 hover:text-primary-600 transition-colors">
                Избранное
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Квартиры в новостройках</h1>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <input
              type="text"
              placeholder="Поиск по ЖК или адресу"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <select
              value={filters.roomCount}
              onChange={(e) => setFilters({ ...filters, roomCount: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Все комнаты</option>
              <option value="0">Студия</option>
              <option value="1">1-комнатная</option>
              <option value="2">2-комнатная</option>
              <option value="3">3-комнатная</option>
              <option value="4">4+ комнатная</option>
            </select>
            
            <input
              type="number"
              placeholder="Цена от"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <input
              type="number"
              placeholder="Цена до"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <input
              type="number"
              placeholder="Площадь от"
              value={filters.minArea}
              onChange={(e) => setFilters({ ...filters, minArea: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <input
              type="number"
              placeholder="Площадь до"
              value={filters.maxArea}
              onChange={(e) => setFilters({ ...filters, maxArea: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Sort and View Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <p className="text-gray-600">Найдено квартир: {filteredListings.length}</p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="price">По цене</option>
              <option value="area">По площади</option>
              <option value="pricePerMeter">По цене за м²</option>
              <option value="floor">По этажу</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Listings */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <p className="mt-2 text-gray-600">Загрузка квартир...</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredListings.map(listing => (
              viewMode === 'grid' ? (
                <div key={listing.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold">{getRoomLabel(listing.roomCount)}, {formatArea(listing.area)}</h3>
                      <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Свободна</span>
                    </div>
                    <p className="text-gray-600 mb-2">{listing.projectName}</p>
                    <p className="text-sm text-gray-500 mb-4">{listing.address}, {listing.floor}/{listing.totalFloors} этаж</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-2xl font-bold text-primary-600">{formatPrice(listing.price)}</p>
                        <p className="text-sm text-gray-500">{formatPrice(listing.pricePerMeter)}/м²</p>
                      </div>
                      <button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition-colors">
                        Подробнее
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={listing.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className="w-32 h-24 bg-gray-300 rounded flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold">{getRoomLabel(listing.roomCount)}, {formatArea(listing.area)}</h3>
                        <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">Свободна</span>
                      </div>
                      <p className="text-gray-600 mb-1">{listing.projectName}</p>
                      <p className="text-sm text-gray-500 mb-3">{listing.address}, {listing.floor}/{listing.totalFloors} этаж</p>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-xl font-bold text-primary-600">{formatPrice(listing.price)}</p>
                          <p className="text-sm text-gray-500">{formatPrice(listing.pricePerMeter)}/м²</p>
                        </div>
                        <button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition-colors">
                          Подробнее
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        )}

        {filteredListings.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600">По вашему запросу ничего не найдено</p>
          </div>
        )}
      </main>
    </div>
  )
}