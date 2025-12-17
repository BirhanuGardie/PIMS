import React from 'react'

const SearchBar = ({ value, onChange, placeholder = 'Search…' }) => {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="form-input md:w-64"
    />
  )
}

export default SearchBar
