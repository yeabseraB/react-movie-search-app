import React from 'react'
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import './Movies.css'

const Movies = ({search,setSearch,fetchMovies,movies}) => {
  return (
    <div className="movies-page">
      <section className="movies-header">
        <h1> movies </h1>
      </section>
      <SearchBar 
      search={search}
      setSearch={setSearch}
      fetchMovies={fetchMovies}/>
      <MovieList movies={movies}/>
      <section className="generes">
       <button>All</button>
       <button>All</button>
       <button>All</button>
       <button>All</button>
       <button>All</button>
       <button>All</button>
       <button>All</button>

      </section>
    </div>
  )
}

export default Movies
