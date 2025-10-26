import { NextRequest } from 'next/server'
import { POST } from '@/app/api/leads/route'

describe('/api/leads', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('POST', () => {
    it('should create a new lead with valid data', async () => {
      const validLeadData = {
        name: 'Иван Иванов',
        phone: '+7 (999) 123-45-67',
        email: 'ivan@example.com',
        message: 'Интересует квартира в ЖК Солнечная долина',
        source: 'project_page',
        metadata: {
          projectId: 'project-1',
          projectName: 'ЖК Солнечная долина'
        }
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(validLeadData),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data).toHaveProperty('id')
      expect(data).toHaveProperty('createdAt')
      expect(data.name).toBe(validLeadData.name)
      expect(data.phone).toBe(validLeadData.phone)
      expect(data.email).toBe(validLeadData.email)
    })

    it('should validate required fields', async () => {
      const invalidLeadData = {
        // Missing required fields: name and phone
        email: 'test@example.com',
        message: 'Test message'
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(invalidLeadData),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data).toHaveProperty('error')
      expect(data.error).toContain('Name is required')
    })

    it('should validate phone number format', async () => {
      const leadWithInvalidPhone = {
        name: 'Test User',
        phone: '123', // Invalid phone format
        email: 'test@example.com'
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(leadWithInvalidPhone),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data).toHaveProperty('error')
      expect(data.error).toContain('Invalid phone number')
    })

    it('should validate email format if provided', async () => {
      const leadWithInvalidEmail = {
        name: 'Test User',
        phone: '+7 (999) 123-45-67',
        email: 'invalid-email' // Invalid email format
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(leadWithInvalidEmail),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data).toHaveProperty('error')
      expect(data.error).toContain('Invalid email')
    })

    it('should accept lead without optional fields', async () => {
      const minimalLeadData = {
        name: 'Минимальный Пользователь',
        phone: '+7 (999) 987-65-43'
        // No email, message, or metadata
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(minimalLeadData),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.name).toBe(minimalLeadData.name)
      expect(data.phone).toBe(minimalLeadData.phone)
      expect(data.email).toBeNull()
      expect(data.message).toBeNull()
    })

    it('should handle malformed JSON', async () => {
      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: 'invalid json',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data).toHaveProperty('error')
    })

    it('should include source and metadata in lead creation', async () => {
      const leadWithMetadata = {
        name: 'Пользователь с метаданными',
        phone: '+7 (999) 555-44-33',
        source: 'listing_page',
        metadata: {
          listingId: 'listing-123',
          price: 8500000,
          roomCount: 2
        }
      }

      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: JSON.stringify(leadWithMetadata),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.source).toBe(leadWithMetadata.source)
      expect(data.metadata).toEqual(leadWithMetadata.metadata)
    })

    it('should handle server errors gracefully', async () => {
      // Mock a database error
      jest.spyOn(console, 'error').mockImplementation(() => {})
      
      // This would typically be done by mocking the database call
      // For this example, we'll simulate it with an invalid request
      const request = new NextRequest('http://localhost:3000/api/leads', {
        method: 'POST',
        body: null,
        headers: {
          'Content-Type': 'application/json'
        }
      })

      const response = await POST(request)
      
      expect(response.status).toBeGreaterThanOrEqual(400)
      expect(response.status).toBeLessThan(600)
    })
  })
})