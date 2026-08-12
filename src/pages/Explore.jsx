import React from 'react'
import Hero from "../components/Hero";
import MovieList from '../components/MovieList';

const Explore = ({search, setSearch, fetchMovies, movies, loading, error}) => {
  return (
    <>
     <Hero 
     search={search}
     setSearch={setSearch}
     fetchMovies={fetchMovies}
     />
     <MovieList movies={movies}/> 
     {loading && <p>Loading...</p>}
     {error && <p>{error}</p>}

    </>
  );
};

export default Explore;
