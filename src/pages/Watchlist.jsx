import react from 'react';
import MovieCard from '../components/MovieCard';
import "./Watchlist.css"
const Watchlist = ({ watchlist }) => {
  return (
    <div className='watchlist-page'>
        <h1>Watchlist</h1>
        <p className='watchlist-count'>{watchlist.length} movies saved</p>
        <div className='movie-list'>
        {watchlist.map((movie) => (
         <MovieCard
         key={movie.id}
         movie={movie}
         />
))}
        </div>
    </div>
  );
};

export default Watchlist;