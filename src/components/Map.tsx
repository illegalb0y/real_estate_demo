'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
})

interface MapProps {
  center?: [number, number]
  zoom?: number
  markers?: Array<{
    id: string
    position: [number, number]
    title: string
    description?: string
    price?: number
    onClick?: () => void
  }>
  className?: string
  height?: string
}

export default function Map({ 
  center = [55.7558, 37.6173], // Moscow coordinates
  zoom = 12,
  markers = [],
  className = '',
  height = '400px'
}: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const markersLayer = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return

    // Initialize map
    mapInstance.current = L.map(mapContainer.current).setView(center, zoom)

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstance.current)

    // Create markers layer
    markersLayer.current = L.layerGroup().addTo(mapInstance.current)

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [center, zoom])

  // Update markers
  useEffect(() => {
    if (!markersLayer.current || !mapInstance.current) return

    // Clear existing markers
    markersLayer.current.clearLayers()

    // Add new markers
    markers.forEach(marker => {
      const leafletMarker = L.marker(marker.position)
        .addTo(markersLayer.current!)

      // Create popup content
      let popupContent = `<div class="font-sans">
        <h3 class="font-semibold text-gray-900">${marker.title}</h3>`
      
      if (marker.description) {
        popupContent += `<p class="text-sm text-gray-600 mt-1">${marker.description}</p>`
      }
      
      if (marker.price) {
        popupContent += `<p class="text-sm font-medium text-gray-900 mt-2">
          от ${marker.price.toLocaleString('ru-RU')} ₽
        </p>`
      }
      
      popupContent += '</div>'

      leafletMarker.bindPopup(popupContent, {
        maxWidth: 250,
        className: 'custom-popup'
      })

      // Add click handler
      if (marker.onClick) {
        leafletMarker.on('click', () => {
          marker.onClick!()
        })
      }
    })

    // Fit bounds if markers exist
    if (markers.length > 0) {
      const group = new L.FeatureGroup(
        markers.map(m => L.marker(m.position))
      )
      mapInstance.current.fitBounds(group.getBounds().pad(0.1))
    }
  }, [markers])

  return (
    <>
      <style jsx global>{`
        .leaflet-container {
          font-family: inherit;
        }
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .custom-popup .leaflet-popup-tip {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
      `}</style>
      <div 
        ref={mapContainer} 
        className={`relative ${className}`}
        style={{ height }}
      />
    </>
  )
}