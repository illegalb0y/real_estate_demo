'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { mockProjects, mockListings } from '@/lib/mock-data'
import { MapPinIcon, BuildingOfficeIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'

export default function ProjectPage() {
  const params = useParams()
  const projectId = params.id as string
  const [activeTab, setActiveTab] = useState('description')
  
  const project = mockProjects.find(p => p.id === projectId)
  const projectListings = mockListings.filter(l => l.projectId === projectId)
  
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Проект не найден</h1>
          <Link href="/projects" className="text-blue-600 hover:underline">
            Вернуться к каталогу
          </Link>
        </div>
      </div>
    )
  }
  
  const statusText = {
    construction: 'Строится',
    ready: 'Сдан',
    design: 'Проектирование'
  }[project.status]
  
  const classText = {
    economy: 'Эконом',
    comfort: 'Комфорт',
    premium: 'Премиум',
    elite: 'Элит'
  }[project.class]
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900">
        <Image
          src={project.images[0]}
          alt={project.name}
          fill
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-white mb-2">{project.name}</h1>
            <p className="text-xl text-gray-200">{project.address}</p>
          </div>
        </div>
      </div>
      
      {/* Quick Info */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-500">Статус</div>
              <div className="font-semibold">{statusText}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Класс</div>
              <div className="font-semibold">{classText}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Срок сдачи</div>
              <div className="font-semibold">
                {new Date(project.completionDate).toLocaleDateString('ru-RU', { 
                  year: 'numeric', 
                  month: 'long' 
                })}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Цены от</div>
              <div className="font-semibold">
                {(project.minPrice / 1000000).toFixed(1)} млн ₽
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex space-x-8 border-b">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-4 px-2 font-medium transition-colors ${
              activeTab === 'description' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Описание
          </button>
          <button
            onClick={() => setActiveTab('apartments')}
            className={`pb-4 px-2 font-medium transition-colors ${
              activeTab === 'apartments' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Квартиры ({projectListings.length})
          </button>
          <button
            onClick={() => setActiveTab('location')}
            className={`pb-4 px-2 font-medium transition-colors ${
              activeTab === 'location' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Расположение
          </button>
        </div>
        
        {/* Tab Content */}
        <div className="py-8">
          {activeTab === 'description' && (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-4">О проекте</h2>
                <p className="text-gray-600 mb-6">{project.description}</p>
                
                <h3 className="text-xl font-bold mb-4">Особенности</h3>
                <ul className="grid grid-cols-2 gap-3 mb-8">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-bold mb-4">Характеристики</h3>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-sm text-gray-500">Этажность</dt>
                      <dd className="font-semibold">{project.floors} этажей</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Корпусов</dt>
                      <dd className="font-semibold">{project.buildings}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Квартир</dt>
                      <dd className="font-semibold">{project.apartments}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Паркинг</dt>
                      <dd className="font-semibold">{project.parkingSpaces} мест</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'apartments' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectListings.map((listing) => (
                  <div key={listing.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6">
                    <div className="mb-4">
                      <div className="text-sm text-gray-500">
                        {listing.roomCount === 0 ? 'Студия' : `${listing.roomCount}-комн.`}
                      </div>
                      <div className="text-2xl font-bold">
                        {(listing.price / 1000000).toFixed(1)} млн ₽
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Площадь</span>
                        <span>{listing.area} м²</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Этаж</span>
                        <span>{listing.floor} из {listing.totalFloors}</span>
                      </div>
                    </div>
                    <Link
                      href={`/listing/${listing.id}`}
                      className="mt-4 block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                      Подробнее
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'location' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Расположение</h2>
              <p className="text-gray-600 mb-6">
                {project.name} расположен по адресу: {project.address}, {project.district} район.
              </p>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <p className="text-gray-500">Карта будет здесь</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}