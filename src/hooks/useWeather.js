import { useState } from 'react'

// ====== استفاده از export default ======
const useWeather = () => {
  const [weatherLocation, setWeatherLocation] = useState({
    lat: null,
    lng: null,
    weatherTemp: null
  })
  const [weatherList, setWeatherList] = useState([])

  const checkWeather = async (lat, lng) => {
    if (!lat || !lng) {
      alert('لطفاً روی نقشه کلیک کنید یا شهری را جستجو کنید')
      return
    }

    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      )
      const data = await res.json()
      
      setWeatherLocation({
        lat: lat,
        lng: lng,
        weatherTemp: data.current.temperature_2m
      })
      
      setWeatherList(prev => [
        ...prev,
        `دمای محدوده شما ${data.current.temperature_2m} است`
      ])
      
      return data
    } catch (error) {
      console.error('خطا در دریافت آب و هوا:', error)
      alert('خطا در دریافت اطلاعات آب و هوا')
    }
  }

  return {
    weatherLocation,
    setWeatherLocation,
    weatherList,
    checkWeather
  }
}

export default useWeather  // ← این خط مهمه