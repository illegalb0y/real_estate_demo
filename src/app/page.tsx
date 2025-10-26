import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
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
              <Link href="/favorites" className="text-gray-700 hover:text-primary-600 transition-colors">
                Избранное
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Найдите свою квартиру мечты
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Полный каталог новостроек с актуальными ценами и планировками от проверенных застройщиков
            </p>
            
            {/* Search Form */}
            <div className="bg-white rounded-lg shadow-lg p-2">
              <form className="flex items-center">
                <input
                  type="text"
                  placeholder="Введите название ЖК, адрес или район..."
                  className="flex-1 px-4 py-3 text-gray-900 outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-6 py-3 rounded-md hover:bg-primary-700 transition-colors"
                >
                  Найти
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Быстрый поиск</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Link href="/listings?rooms=0" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-center">
              <div className="text-2xl font-bold text-primary-600 mb-2">Студии</div>
              <div className="text-gray-600">от 4.5 млн ₽</div>
            </Link>
            <Link href="/listings?rooms=1" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-center">
              <div className="text-2xl font-bold text-primary-600 mb-2">1-комнатные</div>
              <div className="text-gray-600">от 6.2 млн ₽</div>
            </Link>
            <Link href="/listings?rooms=2" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-center">
              <div className="text-2xl font-bold text-primary-600 mb-2">2-комнатные</div>
              <div className="text-gray-600">от 8.9 млн ₽</div>
            </Link>
            <Link href="/listings?rooms=3" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-center">
              <div className="text-2xl font-bold text-primary-600 mb-2">3-комнатные</div>
              <div className="text-gray-600">от 12.4 млн ₽</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Премиальные проекты</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Project Card 1 */}
            <Link href="/project/1" className="group">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    ЖК "Символ"
                  </h3>
                  <p className="text-gray-600 mb-4">Пресненский район</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">от 15.2 млн ₽</span>
                    <span className="text-sm font-semibold text-primary-600">120 квартир</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Project Card 2 */}
            <Link href="/project/2" className="group">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    ЖК "Сердце Столицы"
                  </h3>
                  <p className="text-gray-600 mb-4">Хамовники</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">от 22.5 млн ₽</span>
                    <span className="text-sm font-semibold text-primary-600">85 квартир</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Project Card 3 */}
            <Link href="/project/3" className="group">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gray-300"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    ЖК "Остоженка"
                  </h3>
                  <p className="text-gray-600 mb-4">Остоженка</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">от 35.0 млн ₽</span>
                    <span className="text-sm font-semibold text-primary-600">42 квартиры</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Карта объектов</h2>
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-300 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-600">Интерактивная карта будет здесь</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">О компании</h3>
              <p className="text-gray-400">
                Агрегатор новостроек - ваш надежный помощник в поиске недвижимости
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Покупателям</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/projects" className="hover:text-white">Все проекты</Link></li>
                <li><Link href="/listings" className="hover:text-white">Квартиры</Link></li>
                <li><Link href="/developers" className="hover:text-white">Застройщики</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Информация</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">О сервисе</Link></li>
                <li><Link href="/contacts" className="hover:text-white">Контакты</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Политика конфиденциальности</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Контакты</h3>
              <p className="text-gray-400">
                Телефон: +7 (495) 123-45-67<br />
                Email: info@realestate.ru
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 Агрегатор новостроек. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}