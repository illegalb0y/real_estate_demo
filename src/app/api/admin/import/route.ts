import { NextRequest, NextResponse } from 'next/server'

interface ImportResult {
  success: boolean
  imported: number
  failed: number
  errors: string[]
}

// Validate project data
function validateProject(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!data.name || typeof data.name !== 'string') {
    errors.push('Project name is required and must be a string')
  }
  
  if (!data.address || typeof data.address !== 'string') {
    errors.push('Project address is required and must be a string')
  }
  
  if (!data.developerId || typeof data.developerId !== 'string') {
    errors.push('Developer ID is required and must be a string')
  }
  
  if (typeof data.latitude !== 'number' || typeof data.longitude !== 'number') {
    errors.push('Valid latitude and longitude are required')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Validate listing data
function validateListing(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!data.buildingId || typeof data.buildingId !== 'string') {
    errors.push('Building ID is required and must be a string')
  }
  
  if (typeof data.roomCount !== 'number' || data.roomCount < 0) {
    errors.push('Room count must be a non-negative number')
  }
  
  if (typeof data.floor !== 'number' || data.floor < 1) {
    errors.push('Floor must be a positive number')
  }
  
  if (typeof data.area !== 'number' || data.area <= 0) {
    errors.push('Area must be a positive number')
  }
  
  if (typeof data.price !== 'number' || data.price <= 0) {
    errors.push('Price must be a positive number')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Parse CSV content
function parseCSV(content: string): any[] {
  const lines = content.trim().split('\n')
  if (lines.length < 2) return []
  
  const headers = lines[0].split(',').map(h => h.trim())
  const data = []
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim())
    const obj: any = {}
    
    headers.forEach((header, index) => {
      const value = values[index]
      // Try to parse numbers
      if (!isNaN(Number(value))) {
        obj[header] = Number(value)
      } else if (value.toLowerCase() === 'true') {
        obj[header] = true
      } else if (value.toLowerCase() === 'false') {
        obj[header] = false
      } else {
        obj[header] = value
      }
    })
    
    data.push(obj)
  }
  
  return data
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const type = formData.get('type') as string
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }
    
    if (!['projects', 'listings', 'developers'].includes(type)) {
      return NextResponse.json(
        { error: 'Invalid import type' },
        { status: 400 }
      )
    }
    
    const content = await file.text()
    let data: any[]
    
    // Parse file based on extension
    if (file.name.endsWith('.json')) {
      try {
        data = JSON.parse(content)
        if (!Array.isArray(data)) {
          data = [data]
        }
      } catch (error) {
        return NextResponse.json(
          { error: 'Invalid JSON format' },
          { status: 400 }
        )
      }
    } else if (file.name.endsWith('.csv')) {
      data = parseCSV(content)
    } else {
      return NextResponse.json(
        { error: 'Unsupported file format. Use JSON or CSV' },
        { status: 400 }
      )
    }
    
    // Process import based on type
    const result: ImportResult = {
      success: true,
      imported: 0,
      failed: 0,
      errors: []
    }
    
    for (const item of data) {
      if (type === 'projects') {
        const validation = validateProject(item)
        if (validation.isValid) {
          // In production, save to database
          console.log('Importing project:', item)
          result.imported++
        } else {
          result.failed++
          result.errors.push(...validation.errors)
        }
      } else if (type === 'listings') {
        const validation = validateListing(item)
        if (validation.isValid) {
          // In production, save to database
          console.log('Importing listing:', item)
          result.imported++
        } else {
          result.failed++
          result.errors.push(...validation.errors)
        }
      } else if (type === 'developers') {
        // Simple validation for developers
        if (item.name && typeof item.name === 'string') {
          console.log('Importing developer:', item)
          result.imported++
        } else {
          result.failed++
          result.errors.push('Developer name is required')
        }
      }
    }
    
    // Log import activity
    console.log('Import completed:', {
      file: file.name,
      type,
      imported: result.imported,
      failed: result.failed,
      timestamp: new Date().toISOString()
    })
    
    return NextResponse.json({
      message: `Import completed. ${result.imported} items imported, ${result.failed} failed.`,
      result
    })
    
  } catch (error) {
    console.error('Error in POST /api/admin/import:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Get import history
export async function GET(request: NextRequest) {
  try {
    // In production, fetch from database
    const history = [
      {
        id: '1',
        filename: 'projects_2024_01.json',
        type: 'projects',
        status: 'success',
        imported: 5,
        failed: 0,
        createdAt: '2024-01-24T10:30:00Z'
      },
      {
        id: '2',
        filename: 'listings_batch_1.csv',
        type: 'listings',
        status: 'success',
        imported: 120,
        failed: 0,
        createdAt: '2024-01-23T15:45:00Z'
      }
    ]
    
    return NextResponse.json({
      data: history,
      total: history.length
    })
  } catch (error) {
    console.error('Error in GET /api/admin/import:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}