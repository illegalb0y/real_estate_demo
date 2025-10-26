'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface Project {
  id: string
  name: string
  address: string
  developerId: string
  minPrice: number
  maxPrice: number
  totalApartments: number
  availableApartments: number
  projectClass: string
  mainImage?: string
}

interface Developer {
  id: string
  name: string
}

export default function ProjectsPage() {
  const searchParams = useSearchParams()
  const [projects, setProjects] = useState<Project[]>([])
  const [developers, setDevelopers] = useState<Developer[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  // Filter states
  const [filters, setFilters] = useState({
    developerId: searchParams.get('developerId') || '',
    projectClass: searchParams.get('class') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
  })

  // Mock data for demonstration
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProjects([
        {
          id: '1',
          name: 'ЖК "Символ"',
          address: 'Пресненский район, ул. Пресненская набережная',
          developerId: '1',
          minPrice: 15200000,
          maxPrice: 45000000,
          totalApartments: 350,
          availableApartments: 120,
          projectClass: 'Премиум',
        },
        {
          id: '2',
          name: 'ЖК "Сердце Столицы"',
          address: 'Хамовники, Комсомольский проспект',
          developerId: '2',
          minPrice: 22500000,
          maxPrice: 85000000,
          totalApartments: 250,
          availableApartments: 85,
          projectClass: 'Премиум',
        },
        {
          id: '3',
          name: 'ЖК "Остоженка"',
          address: 'Остоженка, ул. Остоженка',
          developerId: '3',
          minPrice: 35000000,
          maxPrice: 120000000,
          totalApartments: 120,
          availableApartments: 42,
          projectClass: 'Премиум',
        },
        {
          id: '4',
          name: 'ЖК "Река"',
          address: 'Даниловский район, Автозаводская',
          developerId: '1',
          minPrice: 8500000,
          maxPrice: 25000000,
          totalApartments: 450,
          availableApartments: 180,
          projectClass: 'Комфорт',
        },
        {
          id: '5',
          name: 'ЖК "Новые Черемушки"',
          address: 'Черемушки, ул. Профсоюзная',
          developerId: '2',
          minPrice: 7200000,
          maxPrice: 18000000,
          totalApartments: 600,
          availableApartments: 230,
          projectClass: 'Комфорт',
        },
      ])
      
      setDevelopers([
        { id: '1', name: 'ПИК' },
        { id: '2', name: 'Донстрой' },
        { id: '3', name: 'Capital Group' },
      ])
      
      setLoading(false)
    }, 500)
  }, [])

  const formatPrice = (price: number) => {
    return (price / 1000000).toFixed(1) + ' млн ₽'
  }

  const filteredProjects = projects.filter(project => {
    if (filters.developerId && project.developerId !== filters.developerId) return false
    if (filters.projectClass && project.projectClass !== filters.projectClass) return false
    if (filters.minPrice && project.minPrice < Number(filters.minPrice)) return false
    if (filters.maxPrice && project.maxPrice > Number(filters.maxPrice)) return false
    if (filters.search && !project.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !project.address.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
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
              <Link href="/projects" className="text-primary-600 font-medium">
                Проекты
              </Link>
              <Link href="/listings" className="text-gray-700 hover:text-primary-600 transition-colors">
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
        <h1 className="text-3xl font-bold mb-8">Жилые комплексы</h1>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Поиск по названию или адресу"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            
            <select
              value={filters.developerId}
              onChange={(e) => setFilters({ ...filters, developerId: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Все застройщики</option>
              {developers.map(dev => (
                <option key={dev.id} value={dev.id}>{dev.name}</option>
              ))}
            </select>
            
            <select
              value={filters.projectClass}
              onChange={(e) => setFilters({ ...filters, projectClass: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Все классы</option>
              <option value="Эконом">Эконом</option>
              <option value="Комфорт">Комфорт</option>
              <option value="Бизнес">Бизнес</option>
              <option value="Премиум">Премиум</option>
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
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Найдено проектов: {filteredProjects.length}
          </p>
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

        {/* Projects List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <p className="mt-2 text-gray-600">Загрузка проектов...</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredProjects.map(project => (
              viewMode === 'grid' ? (
                <Link key={project.id} href={`/project/${project.id}`} className="group">
                  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="h-48 bg-gray-300"></div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-gray-600 mb-2">{project.address}</p>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                          {project.projectClass}
                        </span>
                        <span className="text-sm text-gray-500">
                          {developers.find(d => d.id === project.developerId)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          от {formatPrice(project.minPrice)}
                        </span>
                        <span className="text-sm font-semibold text-primary-600">
                          {project.availableApartments} квартир
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ) : (
                <Link key={project.id} href={`/project/${project.id}`} className="block">
                  <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-32 h-24 bg-gray-300 rounded flex-shrink-0"></div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 hover:text-primary-600 transition-colors">
                          {project.name}
                        </h3>
                        <p className="text-gray-600 mb-2">{project.address}</p>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                            {project.projectClass}
                          </span>
                          <span className="text-sm text-gray-500">
                            {developers.find(d => d.id === project.developerId)?.name}
                          </span>
                          <span className="text-sm text-gray-500">
                            от {formatPrice(project.minPrice)}
                          </span>
                          <span className="text-sm font-semibold text-primary-600">
                            {project.availableApartments} квартир
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600">По вашему запросу ничего не найдено</p>
          </div>
        )}
      </main>
    </div>
  )
}