const MapControls = ({ mapType, setMapType, onCheckWeather }) => {
  return (
    <div style={{ 
      display: 'flex', 
      gap: '10px', 
      alignItems: 'center',
      flexWrap: 'wrap',
      padding: '12px 20px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0'
    }}>
      <button 
        onClick={() => setMapType('normal')}
        style={{
          padding: '8px 16px',
          backgroundColor: mapType === 'normal' ? '#007bff' : '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        نقشه معمولی
      </button>
      
      <button 
        onClick={() => setMapType('satellite')}
        style={{
          padding: '8px 16px',
          backgroundColor: mapType === 'satellite' ? '#007bff' : '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        نقشه ماهواره‌ای
      </button>
      
      <button 
        onClick={onCheckWeather}
        style={{
          padding: '8px 16px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        بررسی آب و هوا
      </button>
    </div>
  )
}

export default MapControls