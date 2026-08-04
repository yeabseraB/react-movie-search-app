import React from 'react'
import SearchBar from './components/SearchBar';
import { useState} from 'react'
import MovieList from './components/MovieList';
import NavBar from './components/NavBar';
import './App.css'
import  Explore  from './pages/Explore';
import Hero from './components/Hero';
import Movies  from './pages/Movies';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const App = () => {
  const [search, setSearch] = useState("");
  const[movies, setMovies] = useState([]);
  const[loading, setLoading] = useState(false);
  const[error, setError]=useState("");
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
          <Route path="/movies" element={<Movies
          search={search}
          setSearch={setSearch}
          fetchMovies={fetchMovies}
          movies={movies} />} />
        
      
      
       </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App
