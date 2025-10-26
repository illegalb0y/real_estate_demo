import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now()
  for (const [key, value] of rateLimitStore.entries()) {
    if (value.resetTime < now) {
      rateLimitStore.delete(key)
    }
  }
}, 60000) // Clean up every minute

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // Security headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https: blob:; " +
    "font-src 'self' data:; " +
    "connect-src 'self' https://api.mapbox.com https://*.tile.openstreetmap.org; " +
    "frame-ancestors 'none';"
  )
  
  // CORS headers for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const origin = request.headers.get('origin')
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      process.env.NEXT_PUBLIC_APP_URL
    ].filter(Boolean)
    
    if (origin && allowedOrigins.includes(origin)) {
      response.headers.set('Access-Control-Allow-Origin', origin)
      response.headers.set('Access-Control-Allow-Credentials', 'true')
    }
    
    response.headers.set(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, DELETE, OPTIONS'
    )
    response.headers.set(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization'
    )
    
    // Handle preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 200, headers: response.headers })
    }
    
    // Rate limiting for API routes
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    const key = `${ip}:${request.nextUrl.pathname}`
    const now = Date.now()
    const windowMs = 60 * 1000 // 1 minute
    const maxRequests = 100 // 100 requests per minute
    
    // Special limits for certain endpoints
    const specialLimits: Record<string, number> = {
      '/api/leads': 10, // 10 leads per minute
      '/api/admin/import': 5, // 5 imports per minute
    }
    
    const limit = specialLimits[request.nextUrl.pathname] || maxRequests
    
    const current = rateLimitStore.get(key)
    if (current) {
      if (current.resetTime > now) {
        current.count++
        if (current.count > limit) {
          return new NextResponse(
            JSON.stringify({ error: 'Too many requests' }),
            {
              status: 429,
              headers: {
                'Content-Type': 'application/json',
                'X-RateLimit-Limit': limit.toString(),
                'X-RateLimit-Remaining': '0',
                'X-RateLimit-Reset': new Date(current.resetTime).toISOString(),
              },
            }
          )
        }
      } else {
        current.count = 1
        current.resetTime = now + windowMs
      }
    } else {
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + windowMs,
      })
    }
    
    // Add rate limit headers
    const currentLimit = rateLimitStore.get(key)!
    response.headers.set('X-RateLimit-Limit', limit.toString())
    response.headers.set(
      'X-RateLimit-Remaining',
      Math.max(0, limit - currentLimit.count).toString()
    )
    response.headers.set(
      'X-RateLimit-Reset',
      new Date(currentLimit.resetTime).toISOString()
    )
  }
  
  // Cache control for static assets
  if (request.nextUrl.pathname.match(/\.(jpg|jpeg|png|gif|ico|svg|woff|woff2|ttf|eot)$/)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
  }
  
  // Cache control for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    if (request.method === 'GET') {
      // Cache GET requests
      if (request.nextUrl.pathname.includes('/projects') || 
          request.nextUrl.pathname.includes('/listings') ||
          request.nextUrl.pathname.includes('/developers')) {
        response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      } else {
        response.headers.set('Cache-Control', 'no-store, max-age=0')
      }
    } else {
      // Don't cache non-GET requests
      response.headers.set('Cache-Control', 'no-store, max-age=0')
    }
  }
  
  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}