import React from 'react'
import { useState} from 'react'
import MovieList from './components/MovieList';
import NavBar from './components/NavBar';
import './App.css'
import  Explore  from './pages/Explore';
import Hero from './components/Hero';
import Movies  from './pages/Movies';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieDetails from './pages/MovieDetails';
import Watchlist from './pages/Watchlist';

const App = () => {
  const [search, setSearch] = useState("");
  const[movies, setMovies] = useState([]);
  const[loading, setLoading] = useState(false);
  const[selectedGenre, setSelectedGenre] = useState(null);
  const[sortOption, setSortOption] = useState("popular");
  const[error, setError]=useState("");
  const[watchlist, setWatchlist] = useState([]);
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_MOVIE_API_KEY}&query=`;
  const fetchMovies = async (query) =>{
    if(!query.trim()){
    return;
  }
    try{
      setLoading(true);//shows loading indicator
      const response = await fetch(url + encodeURIComponent(query));// send a get request to the api
      const data = await response.json();//pauses the fun until server reponds
      setMovies(data.results || []);//save fetched response
    }catch(err){
     setError("failes to fetch movies");
    }finally{
      setLoading(false);
    }
    console.log(import.meta.env.VITE_MOVIE_API_KEY);
  };
  const fetchMoviesByGenre = async (genreId) =>{
    try{
      setLoading(true);
      setError("");

      let url= "";
      if (genreId === null){
         url = `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`;
    } else {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${import.meta.env.VITE_MOVIE_API_KEY}&with_genres=${genreId}`;
    }
  const response = await fetch(url);
  const data = await response.json();
  
  setMovies(data.results || []);
 } catch (err) {
    setError("Failed to fetch movies.");
  } finally {
    setLoading(false);
  }
  };
  const fetchMoviesBySort = async (sort) =>{
    try{
      setLoading(true);
      setError("");

      let url = "";

      if (sort === "popular"){

      url = `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`;
      } 
      else if (sort === "top_rated") {
      url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`;
      } 
      else if (sort === "latest") {
        url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${import.meta.env.VITE_MOVIE_API_KEY}`;
      }
      const response = await fetch(url);
      const data = await response.json();

      setMovies(data.results || []);
    }catch(err){
      setError(" failed to fetch movies.");
    }finally{
      setLoading(false);
    }
  };
  const addTowatchlist = (movie) => {
    const alreadyExists = watchlist.some((item) => item.id === movie.id);
    if (alreadyExists) {
      alert("Movie is already in the watchlist.");
      return;
    }
    setWatchlist((prevList) => [...prevList, movie]);

  };
  
  return (
    <div>
      <BrowserRouter> 
        <NavBar />
      
        <Routes>
          <Route path="/" element={<Explore
           search={search}
           setSearch={setSearch}
           fetchMovies={fetchMovies}
           movies={movies}
           loading={loading}
           error={error} 
           />
        } 
        
        />
        <Route
          path="/movie/:id"
          element={<MovieDetails />}
        />
        <Route 
        path="/watchlist" 
        element={<Watchlist watchlist={watchlist} />}>
        </Route>
          <Route path="/movies" element={
          <Movies
          search={search}
          setSearch={setSearch}
          fetchMovies={fetchMovies}
          movies={movies} 
          fetchMoviesByGenre={fetchMoviesByGenre}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
          sortOption = {sortOption}
          setSortOption = {setSortOption}
          fetchMoviesBySort = {fetchMoviesBySort}
          addTowatchlist={addTowatchlist}
          />
        } 
          />
        
      
      
       </Routes>
       </BrowserRouter>
    </div>
  );
};


export default App;
