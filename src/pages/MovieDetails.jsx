import react from "react";
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

const MovieDetails =() =>{
    const { id } = useParams();
    
    const[movie, setMovie] = useState(null);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");
    useEffect(() => {
const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`
      );

      const data = await response.json();

      setMovie(data);

    } catch (err) {
      setError("Failed to fetch movie details.");
    } finally {
      setLoading(false);
    }
  };

  fetchMovieDetails();
}, [id]);
    if (loading) {
      return <p>Loading movie...</p>;
    }

    if (error) {
      return <p>{error}</p>;
    }

    if (!movie) {
      return <p>Movie not found.</p>;
    }
    return(
        <div className="movie-details">
            <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title} 
            />
        <div className="movie-details-info">

      <h1>{movie.title}</h1>

      <p>⭐ {movie.vote_average.toFixed(1)}</p>

      <p>{movie.release_date}</p>

      <p>{movie.overview}</p>

    </div>
            
        </div>
    );
};
export default MovieDetails;