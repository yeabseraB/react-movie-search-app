import React from 'react'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './SearchBar.css'

const SearchBar = ({search, setSearch, fetchMovies}) => {
    const [searchTerm, setSearchTerm] = useState("");

    const navigate = useNavigate();
    const handleSearch = (e) => {
      setSearchTerm(e.target.value)
}
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()){
      return;
    }
    setSearch(searchTerm);
    fetchMovies(searchTerm);
    navigate("/movies");
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
    <div className="search-box">
      
        <input className="search-input"
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={handleSearch}
        />
      
      <button className="search-btn" type="submit">Search</button>
    
      
    </div>
    </form>
  )
}

export default SearchBar;
