import React from 'react' 
import { useNavigate } from "react-router-dom";
import './MovieCard.css';

const MovieCard = ({ movie, addTowatchlist }) => {
  const navigate = useNavigate();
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
        <button className="watchlist-btn"onClick={(e) => 
          {e.stopPropagation();
          addTowatchlist(movie)}
        }
        >
        Add to Watchlist
      </button>
    </article>
  );
}

export default MovieCard;
    