'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { HomeIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export default function ThanksPage() {
  useEffect(() => {
    // Можно добавить аналитику или другие действия после успешной отправки
    console.log('Thank you page loaded')
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Success Icon */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-75"></div>
            <CheckCircleIcon className="relative h-24 w-24 text-green-500" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Спасибо за вашу заявку!
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Мы получили вашу заявку и свяжемся с вами в ближайшее время. 
          Наши менеджеры работают ежедневно с 9:00 до 21:00.
        </p>

        {/* Contact Info */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Свяжитесь с нами
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-center text-gray-600">
              <PhoneIcon className="h-5 w-5 mr-2" />
              <span>+7 (495) 123-45-67</span>
            </div>
            <div className="flex items-center justify-center text-gray-600">
              <EnvelopeIcon className="h-5 w-5 mr-2" />
              <span>info@realestate.ru</span>
            </div>
          </div>
        </div>

        {/* What's Next */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            Что дальше?
          </h2>
          <ol className="text-left text-sm text-gray-600 space-y-2">
            <li className="flex items-start">
              <span className="font-semibold mr-2">1.</span>
              <span>Менеджер изучит вашу заявку и подберет лучшие варианты</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">2.</span>
              <span>Мы свяжемся с вами для уточнения деталей</span>
            </li>
            <li className="flex items-start">
              <span className="font-semibold mr-2">3.</span>
              <span>Организуем показ интересующих объектов</span>
            </li>
          </ol>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <HomeIcon className="h-5 w-5 mr-2" />
            Вернуться на главную
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center w-full px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Смотреть другие проекты
          </Link>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-xs text-gray-500">
          Если у вас возникли вопросы, не стесняйтесь обращаться к нам любым удобным способом
        </p>
      </div>
    </div>
  )
}