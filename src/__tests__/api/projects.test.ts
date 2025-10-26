import { NextRequest } from 'next/server'
import { GET } from '@/app/api/projects/route'

// Mock the database or external dependencies if needed
jest.mock('@/lib/db', () => ({
  // Mock implementation
}))

describe('/api/projects', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET', () => {
    it('should return projects list with default pagination', async () => {
      const request = new NextRequest('http://localhost:3000/api/projects')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toHaveProperty('data')
      expect(data).toHaveProperty('total')
      expect(data).toHaveProperty('page')
      expect(data).toHaveProperty('pageSize')
      expect(Array.isArray(data.data)).toBe(true)
    })

    it('should filter projects by developer', async () => {
      const developerId = 'dev-1'
      const request = new NextRequest(
        `http://localhost:3000/api/projects?developer=${developerId}`
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.data.every((project: any) => 
        project.developerId === developerId
      )).toBe(true)
    })

    it('should filter projects by price range', async () => {
      const minPrice = 5000000
      const maxPrice = 10000000
      const request = new NextRequest(
        `http://localhost:3000/api/projects?minPrice=${minPrice}&maxPrice=${maxPrice}`
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.data.every((project: any) => 
        project.minPrice >= minPrice && project.minPrice <= maxPrice
      )).toBe(true)
    })

    it('should handle pagination correctly', async () => {
      const page = 2
      const pageSize = 5
      const request = new NextRequest(
        `http://localhost:3000/api/projects?page=${page}&pageSize=${pageSize}`
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.page).toBe(page)
      expect(data.pageSize).toBe(pageSize)
      expect(data.data.length).toBeLessThanOrEqual(pageSize)
    })

    it('should sort projects by different fields', async () => {
      const sortBy = 'price'
      const sortOrder = 'desc'
      const request = new NextRequest(
        `http://localhost:3000/api/projects?sortBy=${sortBy}&sortOrder=${sortOrder}`
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      
      // Check if sorted correctly
      for (let i = 1; i < data.data.length; i++) {
        expect(data.data[i-1].minPrice).toBeGreaterThanOrEqual(data.data[i].minPrice)
      }
    })

    it('should handle invalid query parameters gracefully', async () => {
      const request = new NextRequest(
        'http://localhost:3000/api/projects?page=invalid&pageSize=-1'
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.page).toBe(1) // Should default to 1
      expect(data.pageSize).toBe(20) // Should default to 20
    })

    it('should return empty array when no projects match filters', async () => {
      const request = new NextRequest(
        'http://localhost:3000/api/projects?minPrice=999999999'
      )
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data.data).toEqual([])
      expect(data.total).toBe(0)
    })
  })
})