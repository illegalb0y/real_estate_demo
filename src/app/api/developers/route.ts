import { NextRequest, NextResponse } from 'next/server'
import { mockDevelopers, mockProjects } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search')
    
    // Filter developers
    let filteredDevelopers = mockDevelopers
    
    if (search) {
      const searchLower = search.toLowerCase()
      filteredDevelopers = filteredDevelopers.filter(developer =>
        developer.name.toLowerCase().includes(searchLower) ||
        developer.description.toLowerCase().includes(searchLower)
      )
    }
    
    // Add project counts
    const developersWithCounts = filteredDevelopers.map(developer => {
      const projects = mockProjects.filter(p => p.developerId === developer.id)
      return {
        ...developer,
        activeProjects: projects.length,
        projectsCount: projects.length
      }
    })
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'name'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    
    developersWithCounts.sort((a, b) => {
      let compareValue = 0
      
      switch (sortBy) {
        case 'name':
          compareValue = a.name.localeCompare(b.name)
          break
        case 'rating':
          compareValue = a.rating - b.rating
          break
        case 'projects':
          compareValue = a.completedProjects - b.completedProjects
          break
        default:
          compareValue = 0
      }
      
      return sortOrder === 'desc' ? -compareValue : compareValue
    })
    
    return NextResponse.json({
      developers: developersWithCounts
    })
  } catch (error) {
    console.error('Error fetching developers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch developers' },
      { status: 500 }
    )
  }
}