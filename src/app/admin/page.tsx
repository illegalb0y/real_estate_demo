'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'import' | 'leads'>('overview')
  
  // Mock statistics
  const stats = {
    totalProjects: 5,
    totalListings: 120,
    totalDevelopers: 3,
    totalLeads: 24,
    newLeadsToday: 3,
    pendingImports: 2
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-xl font-bold">
                ← Вернуться на сайт
              </Link>
              <span className="text-gray-400">|</span>
              <h1 className="text-xl font-bold">Панель администратора</h1>
            </div>
            <div className="text-sm text-gray-400">
              Администратор
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md h-screen sticky top-0">
          <nav className="p-4">
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'overview' 
                      ? 'bg-primary-600 text-white' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  Обзор
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('import')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'import' 
                      ? 'bg-primary-600 text-white' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  Импорт данных
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('leads')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'leads' 
                      ? 'bg-primary-600 text-white' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  Заявки
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Обзор системы</h2>
              
              {/* Statistics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Проекты</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalProjects}</p>
                  <p className="text-sm text-gray-500 mt-1">Всего жилых комплексов</p>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Квартиры</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalListings}</p>
                  <p className="text-sm text-gray-500 mt-1">Доступно для продажи</p>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Застройщики</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalDevelopers}</p>
                  <p className="text-sm text-gray-500 mt-1">Активных партнеров</p>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Заявки</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalLeads}</p>
                  <p className="text-sm text-gray-500 mt-1">Всего получено</p>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Новые заявки</h3>
                  <p className="text-3xl font-bold text-primary-600">{stats.newLeadsToday}</p>
                  <p className="text-sm text-gray-500 mt-1">Сегодня</p>
                </div>
                
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Ожидают импорта</h3>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pendingImports}</p>
                  <p className="text-sm text-gray-500 mt-1">Файлов в очереди</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Быстрые действия</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                    Загрузить данные
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                    Экспорт заявок
                  </button>
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                    Обновить кэш
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Импорт данных</h2>
              
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">Загрузка файлов</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-gray-600 mb-2">
                    Перетащите файлы сюда или нажмите для выбора
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Поддерживаются форматы: JSON, CSV
                  </p>
                  <input
                    type="file"
                    accept=".json,.csv"
                    multiple
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-primary-700 transition-colors"
                  >
                    Выбрать файлы
                  </label>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">История импорта</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Файл</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Тип</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Статус</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Дата</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Записей</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 text-sm">projects_2024_01.json</td>
                        <td className="px-4 py-3 text-sm">Проекты</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                            Успешно
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">24.01.2024 10:30</td>
                        <td className="px-4 py-3 text-sm">5</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">listings_batch_1.csv</td>
                        <td className="px-4 py-3 text-sm">Квартиры</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
                            Успешно
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">23.01.2024 15:45</td>
                        <td className="px-4 py-3 text-sm">120</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Управление заявками</h2>
              
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">Все статусы</option>
                        <option value="new">Новые</option>
                        <option value="processing">В обработке</option>
                        <option value="completed">Завершенные</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Поиск по имени или телефону"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                      Экспорт
                    </button>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">ID</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Имя</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Телефон</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Объект</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Статус</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Дата</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Действия</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 text-sm">#001</td>
                        <td className="px-4 py-3 text-sm font-medium">Иван Иванов</td>
                        <td className="px-4 py-3 text-sm">+7 (999) 123-45-67</td>
                        <td className="px-4 py-3 text-sm">ЖК "Символ"</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">
                            Новая
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">Сегодня, 10:30</td>
                        <td className="px-4 py-3 text-sm">
                          <button className="text-primary-600 hover:text-primary-700">
                            Обработать
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">#002</td>
                        <td className="px-4 py-3 text-sm font-medium">Мария Петрова</td>
                        <td className="px-4 py-3 text-sm">+7 (999) 987-65-43</td>
                        <td className="px-4 py-3 text-sm">ЖК "Река", 2-комн.</td>
                        <td className="px-4 py-3 text-sm">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
                            В обработке
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">Вчера, 15:45</td>
                        <td className="px-4 py-3 text-sm">
                          <button className="text-primary-600 hover:text-primary-700">
                            Детали
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}