import React from 'react'
import SearchBar from './SearchBar'
import NavBar from './NavBar'
import './Hero.css'
import heroImage from '../assets/hero1.jpg';

const Hero = ({search,setSearch, fetchMovies}) => {
  return (
    <div>
    <section className="hero" 
    style={{ backgroundImage: `url(${heroImage})` }}>
    
        <h1>Something worth <em>staying in</em> for.</h1>
        <SearchBar
        search={search}
        setSearch={setSearch}
        fetchMovies={fetchMovies}
      />
      <div className="hero-tags">
      <span>series</span>
      <span>series</span>
      <span>series</span>
      <span>series</span>
      </div>
    </section>
  </div>
  )
}

export default Hero;
