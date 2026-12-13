
import React from "react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./MovieDetails.css";

const MovieDetails = () => {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movie details");
                }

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
        return <div className="details-message">Loading movie...</div>;
    }

    if (error) {
        return <div className="details-message">{error}</div>;
    }

    if (!movie) {
        return <div className="details-message">Movie not found.</div>;
    }

    return (
        <div className="movie-details-page">

            {/* Cinematic backdrop */}

            <div
                className="movie-backdrop"
                style={{
                    backgroundImage: movie.backdrop_path
                        ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
                        : "none"
                }}
            >
                <div className="backdrop-overlay"></div>
            </div>

            {/* Movie information */}

            <section className="movie-details">

                <div className="details-poster">
                    {movie.poster_path ? (
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                        />
                    ) : (
                        <div className="details-poster-placeholder">
                            No poster available
                        </div>
                    )}
                </div>

                <div className="movie-details-info">

                    <span className="details-label">
                        MOVIE DETAILS
                    </span>

                    <h1>{movie.title}</h1>

                    {movie.tagline && (
                        <p className="movie-tagline">
                            {movie.tagline}
                        </p>
                    )}

                    <div className="movie-meta">

                        <span className="details-rating">
                            ★ {movie.vote_average?.toFixed(1) ?? "N/A"}
                        </span>

                        <span>
                            {movie.release_date || "Release date unavailable"}
                        </span>

                        {movie.runtime > 0 && (
                            <span>{movie.runtime} min</span>
                        )}

                    </div>

                    <div className="movie-genres">
                        {movie.genres?.map((genre) => (
                            <span key={genre.id} className="genre-tag">
                                {genre.name}
                            </span>
                        ))}
                    </div>

                    <div className="movie-overview">
                        <h2>Overview</h2>
                        <p>
                            {movie.overview || "No overview available."}
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default MovieDetails;
