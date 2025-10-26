import { NextRequest, NextResponse } from 'next/server'
import { mockProjects, mockDevelopers } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q') || ''
    const type = searchParams.get('type') || 'all'
    
    if (!query || query.length < 2) {
      return NextResponse.json({ suggestions: [] })
    }
    
    const queryLower = query.toLowerCase()
    const suggestions: any[] = []
    
    // Search in projects
    if (type === 'all' || type === 'projects') {
      const projectSuggestions = mockProjects
        .filter(project => 
          project.name.toLowerCase().includes(queryLower) ||
          project.address.toLowerCase().includes(queryLower) ||
          project.district.toLowerCase().includes(queryLower)
        )
        .slice(0, 5)
        .map(project => ({
          type: 'project',
          id: project.id,
          title: project.name,
          subtitle: `${project.address}, ${project.district}`,
          price: `от ${(project.minPrice / 1000000).toFixed(1)} млн ₽`,
          icon: 'building'
        }))
      
      suggestions.push(...projectSuggestions)
    }
    
    // Search in developers
    if (type === 'all' || type === 'developers') {
      const developerSuggestions = mockDevelopers
        .filter(developer => 
          developer.name.toLowerCase().includes(queryLower)
        )
        .slice(0, 3)
        .map(developer => ({
          type: 'developer',
          id: developer.id,
          title: developer.name,
          subtitle: `Застройщик, ${developer.completedProjects} завершенных проектов`,
          icon: 'company'
        }))
      
      suggestions.push(...developerSuggestions)
    }
    
    // Search in districts
    if (type === 'all' || type === 'districts') {
      const districts = Array.from(new Set(mockProjects.map(p => p.district)))
      const districtSuggestions = districts
        .filter(district => district.toLowerCase().includes(queryLower))
        .slice(0, 3)
        .map(district => ({
          type: 'district',
          id: district,
          title: district,
          subtitle: `Район`,
          count: mockProjects.filter(p => p.district === district).length,
          icon: 'location'
        }))
      
      suggestions.push(...districtSuggestions)
    }
    
    // Sort by relevance (exact matches first)
    suggestions.sort((a, b) => {
      const aExact = a.title.toLowerCase().startsWith(queryLower)
      const bExact = b.title.toLowerCase().startsWith(queryLower)
      if (aExact && !bExact) return -1
      if (!aExact && bExact) return 1
      return 0
    })
    
    return NextResponse.json({
      suggestions: suggestions.slice(0, 8)
    })
  } catch (error) {
    console.error('Error in suggest API:', error)
    return NextResponse.json(
      { error: 'Failed to get suggestions' },
      { status: 500 }
    )
  }
}