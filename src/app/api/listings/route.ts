
import { NextRequest, NextResponse } from 'next/server'
import { mockListings } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Parse filters
    const filters = {
      projectId: searchParams.get('projectId'),
      developerId: searchParams.get('developerId'),
      roomCount: searchParams.get('roomCount')?.split(',').map(Number),
      minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
      minArea: searchParams.get('minArea') ? parseFloat(searchParams.get('minArea')!) : undefined,
      maxArea: searchParams.get('maxArea') ? parseFloat(searchParams.get('maxArea')!) : undefined,
      minFloor: searchParams.get('minFloor') ? parseInt(searchParams.get('minFloor')!) : undefined,
      maxFloor: searchParams.get('maxFloor') ? parseInt(searchParams.get('maxFloor')!) : undefined,
      status: searchParams.get('status'),
      search: searchParams.get('search'),
      bounds: searchParams.get('bounds')
    }
    
    // Filter listings
    let filteredListings = mockListings.filter(listing => {
      if (filters.projectId && listing.projectId !== filters.projectId) return false
      if (filters.developerId && !listing.projectId.includes(filters.developerId)) return false
      if (filters.roomCount && !filters.roomCount.includes(listing.roomCount)) return false
      if (filters.minPrice && listing.price < filters.minPrice) return false
      if (filters.maxPrice && listing.price > filters.maxPrice) return false
      if (filters.minArea && listing.area < filters.minArea) return false
      if (filters.maxArea && listing.area > filters.maxArea) return false
      if (filters.minFloor && listing.floor < filters.minFloor) return false
      if (filters.maxFloor && listing.floor > filters.maxFloor) return false
      if (filters.status && listing.status !== filters.status) return false
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          listing.projectName.toLowerCase().includes(searchLower) ||
          listing.address.toLowerCase().includes(searchLower) ||
          listing.description.toLowerCase().includes(searchLower) ||
          listing.developerName.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }
      
      return true
    })
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'price'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    
    filteredListings.sort((a, b) => {
      let compareValue = 0
      
      switch (sortBy) {
        case 'price':
          compareValue = a.price - b.price
          break
        case 'pricePerMeter':
          compareValue = a.pricePerMeter - b.pricePerMeter
          break
        case 'area':
          compareValue = a.area - b.area
          break
        case 'floor':
          compareValue = a.floor - b.floor
          break
        default:
          compareValue = 0
      }
      
      return sortOrder === 'desc' ? -compareValue : compareValue
    })
    
    // Pagination
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = (page - 1) * limit
    
    const paginatedListings = filteredListings.slice(offset, offset + limit)
    const total = filteredListings.length
    
    // Calculate aggregations
    const aggregations = {
      roomCount: {} as Record<number, number>,
      priceRange: {
        min: Math.min(...filteredListings.map(l => l.price)),
        max: Math.max(...filteredListings.map(l => l.price))
      },
      areaRange: {
        min: Math.min(...filteredListings.map(l => l.area)),
        max: Math.max(...filteredListings.map(l => l.area))
      }
    }
    
    // Count by room type
    filteredListings.forEach(listing => {
      aggregations.roomCount[listing.roomCount] = (aggregations.roomCount[listing.roomCount] || 0) + 1
    })
    
    return NextResponse.json({
      listings: paginatedListings,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      aggregations
    })
  } catch (error) {
    console.error('Error fetching listings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch listings' },
      { status: 500 }
    )
  }
}