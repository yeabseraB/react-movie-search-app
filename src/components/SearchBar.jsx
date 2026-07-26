import React from 'react'
import { useState } from "react"

const SearchBar = ({search, setSearch, fetchMovies}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const handleSearch = (e) => {
      setSearchTerm(e.target.value)
}
  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(searchTerm);
    fetchMovies(searchTerm);
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-form">
        <input className="search-input"
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={handleSearch}
        />
      
      <button className="search-btn">Search</button>
    
      </form>
    </div>
  )
}

export default SearchBar;
