import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// ====== حل مشکل آیکون مارکر ======
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Map = ({ onMapClick, mapType, onMount }) => {
  const mapRef = useRef(null)
  const markerRef = useRef(null)

  // ====== تایل‌های نقشه ======
  const normalMap = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    { attribution: '© OpenStreetMap contributors' }
  )
  
  const satelliteMap = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { attribution: 'Tiles © Esri' }
  )

  // ====== تابع addMarker ======
  const addMarker = (lat, lng, popupText = '') => {
    if (!mapRef.current) {
      console.error('نقشه هنوز آماده نیست')
      return
    }
    
    // حذف مارکر قبلی
    if (markerRef.current) {
      mapRef.current.removeLayer(markerRef.current)
      markerRef.current = null
    }
    
    // ایجاد مارکر جدید
    const newMarker = L.marker([lat, lng]).addTo(mapRef.current)
    
    if (popupText) {
      newMarker.bindPopup(popupText).openPopup()
    }
    
    markerRef.current = newMarker
    mapRef.current.setView([lat, lng], 13)
    
    console.log('مارکر اضافه شد:', lat, lng) // برای دیباگ
  }

  // ====== راه‌اندازی نقشه ======
  useEffect(() => {
    const map = L.map('map').setView([30.283937, 57.083363], 13)
    normalMap.addTo(map)
    mapRef.current = map

    // اضافه کردن تابع addMarker به map
    map.addMarker = addMarker

    // فراخوانی onMount با map
    if (onMount) {
      onMount(map)
    }

    // ====== رویداد کلیک روی نقشه ======
    const handleMapClick = (e) => {
      // حذف مارکر قبلی
      if (markerRef.current) {
        map.removeLayer(markerRef.current)
        markerRef.current = null
      }
      
      // ایجاد مارکر جدید
      const newMarker = L.marker([e.latlng.lat, e.latlng.lng]).addTo(map)
      markerRef.current = newMarker
      
      // ارسال مختصات به کامپوننت والد
      onMapClick(e.latlng.lat, e.latlng.lng)
    }

    map.on('click', handleMapClick)

    // ====== پاک‌سازی ======
    return () => {
      map.off('click', handleMapClick)
      if (markerRef.current) {
        map.removeLayer(markerRef.current)
      }
      map.remove()
    }
  }, []) // وابستگی خالی

  // ====== تغییر نوع نقشه ======
  useEffect(() => {
    if (!mapRef.current) return
    
    if (mapType === 'normal') {
      mapRef.current.removeLayer(satelliteMap)
      mapRef.current.addLayer(normalMap)
    } else {
      mapRef.current.removeLayer(normalMap)
      mapRef.current.addLayer(satelliteMap)
    }
  }, [mapType])

  return (
    <div 
      id="map" 
      style={{ 
        height: '500px', 
        width: '100%', 
        borderRadius: '8px', 
        overflow: 'hidden' 
      }} 
    />
  )
}

export default Map