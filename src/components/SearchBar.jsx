const SearchBar = ({ citySearch, setCitySearch, onSearch }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <div style={{ 
      display: 'flex', 
      gap: '10px', 
      alignItems: 'center',
      flex: '1',
      minWidth: '200px'
    }}>
      <input 
        type="text" 
        value={citySearch}
        onChange={(e) => setCitySearch(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="نام شهر را وارد کنید..."
        style={{ 
          padding: '8px 12px',
          flex: '1',
          minWidth: '150px',
          border: '1px solid #ccc',
          borderRadius: '4px'
        }}
      />
      
      <button 
        onClick={onSearch}
        style={{
          padding: '8px 16px',
          backgroundColor: '#17a2b8',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        جستجوی شهر
      </button>
    </div>
  )
}

export default SearchBar