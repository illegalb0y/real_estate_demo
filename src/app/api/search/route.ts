import { NextRequest, NextResponse } from 'next/server'

interface SearchResult {
  id: string
  type: 'project' | 'listing'
  title: string
  description: string
  address: string
  price?: number
  area?: number
  roomCount?: number
  projectName?: string
  developerName?: string
  relevance: number
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const type = searchParams.get('type') // 'all', 'projects', 'listings'
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius') || '5' // km
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { error: 'Query must be at least 2 characters long' },
        { status: 400 }
      )
    }

    // In production, this would use Prisma with PostgreSQL full-text search
    // Example of how it would work with real database:
    /*
    const searchQuery = query.trim().split(' ').join(' & ') // Convert to tsquery format
    
    let results = []
    
    if (type === 'all' || type === 'projects') {
      const projects = await prisma.$queryRaw`
        SELECT 
          id,
          'project' as type,
          name as title,
          description,
          address,
          min_price as price,
          developer_id,
          latitude,
          longitude,
          ts_rank(search_vector, to_tsquery('russian', ${searchQuery})) as relevance
        FROM projects
        WHERE search_vector @@ to_tsquery('russian', ${searchQuery})
        ${lat && lng ? Prisma.sql`AND ST_DWithin(
          geography(ST_MakePoint(longitude, latitude)),
          geography(ST_MakePoint(${lng}, ${lat})),
          ${radius * 1000}
        )` : Prisma.empty}
        ORDER BY relevance DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `
      results.push(...projects)
    }
    
    if (type === 'all' || type === 'listings') {
      const listings = await prisma.$queryRaw`
        SELECT 
          l.id,
          'listing' as type,
          CONCAT(l.room_count, '-комн. квартира, ', l.area, ' м²') as title,
          l.description,
          p.address,
          l.price,
          l.area,
          l.room_count,
          p.name as project_name,
          d.name as developer_name,
          p.latitude,
          p.longitude,
          ts_rank(l.search_vector, to_tsquery('russian', ${searchQuery})) as relevance
        FROM listings l
        JOIN buildings b ON l.building_id = b.id
        JOIN projects p ON b.project_id = p.id
        JOIN developers d ON p.developer_id = d.id
        WHERE l.search_vector @@ to_tsquery('russian', ${searchQuery})
          OR p.search_vector @@ to_tsquery('russian', ${searchQuery})
        ${lat && lng ? Prisma.sql`AND ST_DWithin(
          geography(ST_MakePoint(p.longitude, p.latitude)),
          geography(ST_MakePoint(${lng}, ${lat})),
          ${radius * 1000}
        )` : Prisma.empty}
        ORDER BY relevance DESC
        LIMIT ${limit}
        OFFSET ${offset}
      `
      results.push(...listings)
    }
    */

    // Mock data for demonstration
    const mockResults: SearchResult[] = [
      {
        id: 'project-1',
        type: 'project',
        title: 'ЖК Солнечная долина',
        description: 'Современный жилой комплекс с развитой инфраструктурой',
        address: 'ул. Садовая, д. 15',
        price: 5500000,
        developerName: 'СтройИнвест',
        relevance: 0.95
      },
      {
        id: 'listing-1',
        type: 'listing',
        title: '2-комн. квартира, 65.5 м²',
        description: 'Уютная квартира с панорамным видом',
        address: 'ул. Садовая, д. 15',
        price: 8500000,
        area: 65.5,
        roomCount: 2,
        projectName: 'ЖК Солнечная долина',
        developerName: 'СтройИнвест',
        relevance: 0.85
      },
      {
        id: 'project-2',
        type: 'project',
        title: 'ЖК Парковый',
        description: 'Жилой комплекс рядом с парком',
        address: 'ул. Парковая, д. 10',
        price: 6000000,
        developerName: 'ПаркДевелопмент',
        relevance: 0.75
      }
    ]

    // Filter by query (simple text matching for mock)
    const filteredResults = mockResults.filter(result => {
      const searchText = `${result.title} ${result.description} ${result.address}`.toLowerCase()
      return searchText.includes(query.toLowerCase())
    })

    // Apply type filter
    const typeFilteredResults = type && type !== 'all' 
      ? filteredResults.filter(r => r.type === type.slice(0, -1)) // Remove 's' from 'projects'/'listings'
      : filteredResults

    // Apply pagination
    const paginatedResults = typeFilteredResults.slice(offset, offset + limit)

    // Calculate facets for filtering
    const facets = {
      types: {
        all: filteredResults.length,
        projects: filteredResults.filter(r => r.type === 'project').length,
        listings: filteredResults.filter(r => r.type === 'listing').length
      },
      priceRange: {
        min: Math.min(...filteredResults.map(r => r.price || 0)),
        max: Math.max(...filteredResults.map(r => r.price || 0))
      },
      locations: [
        { name: 'Центральный район', count: 15 },
        { name: 'Северный район', count: 8 },
        { name: 'Южный район', count: 5 }
      ]
    }

    return NextResponse.json({
      data: paginatedResults,
      total: typeFilteredResults.length,
      facets,
      query,
      limit,
      offset
    })

  } catch (error) {
    console.error('Error in GET /api/search:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}