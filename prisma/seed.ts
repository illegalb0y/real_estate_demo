import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...')

  // Очистка существующих данных
  await prisma.lead.deleteMany()
  await prisma.listing.deleteMany()
  await prisma.building.deleteMany()
  await prisma.project.deleteMany()
  await prisma.developer.deleteMany()

  console.log('🗑️  Существующие данные очищены')

  // Загрузка данных из файлов
  const developersData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/sample-developers.json'), 'utf8')
  )
  
  const projectsData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '../data/sample-projects.json'), 'utf8')
  )

  // Создание застройщиков
  console.log('👷 Создаем застройщиков...')
  const developers = await Promise.all(
    developersData.map(async (dev: any) => {
      return await prisma.developer.create({
        data: {
          id: dev.id,
          name: dev.name,
          description: dev.description,
          logo: dev.logo,
          website: dev.website,
          phone: dev.phone,
          email: dev.email,
          foundedYear: dev.foundedYear,
          rating: dev.rating,
        },
      })
    })
  )
  console.log(`✅ Создано застройщиков: ${developers.length}`)

  // Создание проектов и зданий
  console.log('🏗️  Создаем проекты...')
  const projects = await Promise.all(
    projectsData.map(async (project: any) => {
      const createdProject = await prisma.project.create({
        data: {
          id: project.id,
          developerId: project.developerId,
          name: project.name,
          slug: project.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
          address: project.address,
          description: project.description,
          latitude: project.latitude,
          longitude: project.longitude,
          minPrice: project.minPrice,
          maxPrice: project.maxPrice,
          projectClass: project.class,
          totalApartments: project.apartments,
          parkingSpaces: project.parkingSpaces,
          constructionEnd: project.completionDate ? new Date(project.completionDate) : null,
          isCompleted: project.status === 'ready',
          mainImage: project.images?.[0],
          images: project.images || [],
          infrastructure: project.features || [],
        },
      })

      // Создание зданий для проекта
      const buildingCount = project.buildings || 1
      for (let i = 1; i <= buildingCount; i++) {
        await prisma.building.create({
          data: {
            id: `${project.id}-building-${i}`,
            projectId: project.id,
            name: `Корпус ${i}`,
            totalFloors: project.floors || 10,
            constructionEnd: project.completionDate ? new Date(project.completionDate) : null,
            isCompleted: project.status === 'ready',
          },
        })
      }

      return createdProject
    })
  )
  console.log(`✅ Создано проектов: ${projects.length}`)

  // Создание квартир
  console.log('🏠 Создаем квартиры...')
  const listingsCSV = fs.readFileSync(
    path.join(__dirname, '../data/sample-listings.csv'), 
    'utf8'
  )
  
  const lines = listingsCSV.trim().split('\n')
  const headers = lines[0].split(',').map(h => h.trim())
  
  let listingCount = 0
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim())
    const listing: any = {}
    
    headers.forEach((header, index) => {
      const value = values[index]
      if (header === 'features') {
        listing[header] = value.split(';').map(f => f.trim())
      } else if (header === 'balcony') {
        listing[header] = value === 'true'
      } else if (!isNaN(Number(value))) {
        listing[header] = Number(value)
      } else {
        listing[header] = value
      }
    })

    // Создание квартиры
    await prisma.listing.create({
      data: {
        buildingId: listing.buildingId,
        roomCount: listing.roomCount,
        floor: listing.floor,
        area: listing.area,
        livingArea: listing.livingArea,
        kitchenArea: listing.kitchenArea,
        price: listing.price,
        pricePerMeter: listing.pricePerMeter,
        status: listing.status,
        planImage: listing.planImage,
        balcony: listing.balcony,
        windowView: listing.viewType,
        layout: listing.finishType,
      },
    })
    listingCount++
  }
  console.log(`✅ Создано квартир: ${listingCount}`)

  // Создание тестовых лидов
  console.log('📞 Создаем тестовые заявки...')
  const leads = await prisma.lead.createMany({
    data: [
      {
        name: 'Иван Иванов',
        phone: '+7 (999) 123-45-67',
        email: 'ivan@example.com',
        message: 'Интересует квартира в ЖК Солнечная долина',
        source: 'project_page',
        status: 'new',
      },
      {
        name: 'Мария Петрова',
        phone: '+7 (999) 234-56-78',
        email: 'maria@example.com',
        message: 'Хочу посмотреть двухкомнатную квартиру',
        source: 'listing_page',
        status: 'processing',
      },
      {
        name: 'Александр Сидоров',
        phone: '+7 (999) 345-67-89',
        message: 'Прошу перезвонить по поводу ЖК Парковый',
        source: 'homepage',
        status: 'new',
      },
    ],
  })
  console.log(`✅ Создано заявок: ${leads.count}`)

  console.log('✨ База данных успешно заполнена!')
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })