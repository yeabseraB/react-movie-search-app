import React from 'react'
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import { useState } from 'react';
import { useEffect } from 'react';
import { genres } from "../data/genres"
import './Movies.css'


const Movies = ({
  search,
  setSearch,
  fetchMovies,
  movies,
  selectedGenre,
  setSelectedGenre,
  fetchMoviesByGenre,
  sortOption,
  setSortOption,
  fetchMoviesBySort,
  addTowatchlist,

}) => {
  useEffect(() =>{
    fetchMoviesByGenre(null);
  },[]);
  return (
    <div className="movies-page">
      <section className="movies-header">
        <h1> movies </h1>
        <p>Browse and discover your favorite films</p>
      </section>
      <SearchBar 
      search={search}
      setSearch={setSearch}
      fetchMovies={fetchMovies}/>
      <div className="movies-controls">
      <div className="genre">
       {genres.map((genre) =>(
        <button 
        key={genre.id}
        className={selectedGenre === genre.id ? "active" : ""}
        onClick={()=> {
          setSelectedGenre(genre.id);
          fetchMoviesByGenre(genre.id);
        }}
        >
        {genre.name}
        </button>

       ))}

      </div>
      <select
      value={sortOption}
      onChange={(e) =>{
        setSortOption(e.target.value);
        fetchMoviesBySort(e.target.value);
      }}>
      <option value="popular">Popular</option>
      <option value="top_rated">Top Rated</option>
      <option value="latest">Latest</option>
      </select>
      </div>
      <MovieList 
      movies={movies}
      addTowatchlist={addTowatchlist}/>
    </div>
  )
}
   
export default Movies;
