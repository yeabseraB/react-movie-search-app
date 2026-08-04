import React from 'react'
import { useState } from "react"
import './SearchBar.css'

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
    <form onSubmit={handleSubmit} className="search-form">
    <div className="search-bar">
      
        <input className="search-input"
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={handleSearch}
        />
      
      <button className="search-btn">Search</button>
    
      
    </div>
    </form>
  )
}

export default SearchBar;
