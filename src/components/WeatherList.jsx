const WeatherList = ({ weatherList }) => {
  if (weatherList.length === 0) {
    return null
  }

  return (
    <ul style={{ marginTop: '15px' }}>
      {weatherList.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export default WeatherList