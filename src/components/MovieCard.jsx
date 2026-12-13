import React from 'react' 
import REact, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './MovieCard.css';

const MovieCard = ({ movie, addTowatchlist }) => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = React.useState(false);

  const handleAddToWatchlist = (movie) => {
    addTowatchlist(movie);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <article className="movie-card"
    onClick={() => navigate(`/movie/${movie.id}`)}>
      <div className="movie-poster-wrapper">
      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      ) : (
          <div className="poster-placeholder">
          No poster
        </div>
                )}
        <div className="movie-rating">
          {movie.vote_average?.toFixed(1)}
        </div>
        <div className="movie-card-overlay">
        <span> View Details</span>
        </div>
      </div>
      <div className="movie-card-info">
      <h2>{movie.title}</h2>
      </div>
      <p className="movie-year">
          {movie.release_date?.slice(0, 4)}
        </p>
        <button className="add-watchlist-btn"onClick={(e) => 
          {e.stopPropagation();
          handleAddToWatchlist(movie)}
        }
        >
        Add to Watchlist
      </button>
      {showToast && ( < div className="watchlist-toast">
       ✓ {movie.title} added to watchlist!
      </div>)}
    </article>
  );
}

export default MovieCard;
