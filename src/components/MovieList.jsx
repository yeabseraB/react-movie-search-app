import React from "react";
import MovieCard from "./MovieCard";
import './MovieList.css';

const MovieList = ({movies, addTowatchlist}) => {
  return (
    <div className="movie-list">
      {movies.map((movie)=>(
        <MovieCard
        key={movie.id}
        movie={movie}
        addTowatchlist={addTowatchlist}
        />

      ))}
    </div>
  );
};

export default MovieList
