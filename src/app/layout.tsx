import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Агрегатор новостроек - Найдите свою квартиру мечты',
  description: 'Полный каталог новостроек с удобным поиском, фильтрами и интерактивной картой. Актуальные цены и планировки от застройщиков.',
  keywords: 'новостройки, квартиры, недвижимость, застройщики, ЖК, жилые комплексы',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}