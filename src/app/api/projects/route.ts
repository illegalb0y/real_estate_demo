import { NextRequest, NextResponse } from 'next/server'
import { mockProjects, mockListings } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Parse filters
    const filters = {
      developerId: searchParams.get('developerId'),
      district: searchParams.get('district'),
      minPrice: searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')!) : undefined,
      maxPrice: searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')!) : undefined,
      status: searchParams.get('status'),
      class: searchParams.get('class'),
      search: searchParams.get('search'),
      bounds: searchParams.get('bounds')
    }
    
    // Filter projects
    let filteredProjects = mockProjects.filter(project => {
      if (filters.developerId && project.developerId !== filters.developerId) return false
      if (filters.district && project.district !== filters.district) return false
      if (filters.minPrice && project.maxPrice < filters.minPrice) return false
      if (filters.maxPrice && project.minPrice > filters.maxPrice) return false
      if (filters.status && project.status !== filters.status) return false
      if (filters.class && project.class !== filters.class) return false
      
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          project.name.toLowerCase().includes(searchLower) ||
          project.address.toLowerCase().includes(searchLower) ||
          project.district.toLowerCase().includes(searchLower) ||
          project.developerName.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }
      
      // Bounds filter
      if (filters.bounds) {
        const [west, south, east, north] = filters.bounds.split(',').map(Number)
        if (project.longitude < west || project.longitude > east ||
            project.latitude < south || project.latitude > north) {
          return false
        }
      }
      
      return true
    })
    
    // Add apartment counts
    const projectsWithCounts = filteredProjects.map(project => {
      const apartmentCount = mockListings.filter(
        listing => listing.projectId === project.id && listing.status === 'available'
      ).length
      
      return {
        ...project,
        availableApartments: apartmentCount
      }
    })
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'price'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    
    projectsWithCounts.sort((a, b) => {
      let compareValue = 0
      
      switch (sortBy) {
        case 'price':
          compareValue = a.minPrice - b.minPrice
          break
        case 'name':
          compareValue = a.name.localeCompare(b.name)
          break
        case 'completion':
          compareValue = new Date(a.completionDate).getTime() - new Date(b.completionDate).getTime()
          break
        default:
          compareValue = 0
      }
      
      return sortOrder === 'desc' ? -compareValue : compareValue
    })
    
    // Pagination
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = (page - 1) * limit
    
    const paginatedProjects = projectsWithCounts.slice(offset, offset + limit)
    const total = projectsWithCounts.length
    
    return NextResponse.json({
      projects: paginatedProjects,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}