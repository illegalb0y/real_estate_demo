'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { mockListings, mockProjects, addMockLead } from '@/lib/mock-data'
import { 
  HomeIcon, 
  Square2StackIcon, 
  ArrowsUpDownIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  CheckIcon
} from '@heroicons/react/24/outline'

export default function ListingPage() {
  const params = useParams()
  const router = useRouter()
  const listingId = params.id as string
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const listing = mockListings.find(l => l.id === listingId)
  const project = listing ? mockProjects.find(p => p.id === listing.projectId) : null
  
  if (!listing || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Квартира не найдена</h1>
          <Link href="/listings" className="text-blue-600 hover:underline">
            Вернуться к каталогу
          </Link>
        </div>
      </div>
    )
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          listingId: listing.id,
          projectId: project.id,
          source: 'listing_page'
        })
      })
      
      if (response.ok) {
        router.push('/thanks')
      } else {
        alert('Ошибка при отправке заявки. Попробуйте еще раз.')
      }
    } catch (error) {
      alert('Ошибка при отправке заявки. Попробуйте еще раз.')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">
              Главная
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/listings" className="text-gray-500 hover:text-gray-700">
              Квартиры
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href={`/project/${project.id}`} className="text-gray-500 hover:text-gray-700">
              {project.name}
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">
              {listing.roomCount === 0 ? 'Студия' : `${listing.roomCount}-комн.`}, {listing.area} м²
            </span>
          </nav>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
              <div className="relative h-96">
                <Image
                  src={listing.planImage}
                  alt="План квартиры"
                  fill
                  className="object-contain p-4"
                />
              </div>
            </div>
            
            {/* Details */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h1 className="text-2xl font-bold mb-6">
                {listing.roomCount === 0 ? 'Студия' : `${listing.roomCount}-комнатная квартира`} в {project.name}
              </h1>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="font-semibold mb-3">Основные характеристики</h3>
                  <dl className="space-y-2">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Общая площадь</dt>
                      <dd className="font-medium">{listing.area} м²</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Жилая площадь</dt>
                      <dd className="font-medium">{listing.livingArea} м²</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Площадь кухни</dt>
                      <dd className="font-medium">{listing.kitchenArea} м²</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Этаж</dt>
                      <dd className="font-medium">{listing.floor} из {listing.totalFloors}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Высота потолков</dt>
                      <dd className="font-medium">{listing.ceilingHeight} м</dd>
                    </div>
                  </dl>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-3">Дополнительно</h3>
                  <dl className="space-y-2">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Отделка</dt>
                      <dd className="font-medium">{listing.finishType}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Балкон/лоджия</dt>
                      <dd className="font-medium">{listing.balcony ? 'Есть' : 'Нет'}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Вид из окон</dt>
                      <dd className="font-medium">{listing.viewType}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Статус</dt>
                      <dd className="font-medium">
                        <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                          listing.status === 'available' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {listing.status === 'available' ? 'Свободна' : 'Забронирована'}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
              
              {listing.description && (
                <div className="mb-8">
                  <h3 className="font-semibold mb-3">Описание</h3>
                  <p className="text-gray-600">{listing.description}</p>
                </div>
              )}
              
              {listing.features && listing.features.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-3">Особенности</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {listing.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <CheckIcon className="h-5 w-5 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {(listing.price / 1000000).toFixed(2)} млн ₽
              </div>
              <div className="text-gray-500 mb-6">
                {listing.pricePerMeter.toLocaleString('ru-RU')} ₽/м²
              </div>
              
              <button
                onClick={() => setShowLeadForm(true)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors mb-4"
              >
                Оставить заявку
              </button>
              
              <Link
                href={`/project/${project.id}`}
                className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Все квартиры в {project.name}
              </Link>
              
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold mb-3">О проекте</h3>
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="text-gray-500">Название</dt>
                    <dd className="font-medium">{project.name}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">Адрес</dt>
                    <dd className="font-medium">{project.address}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500">Застройщик</dt>
                    <dd className="font-medium">{listing.developerName}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Lead Form Modal */}
      {showLeadForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Оставить заявку</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ваше имя *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Телефон *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Комментарий
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Отправка...' : 'Отправить'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowLeadForm(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}