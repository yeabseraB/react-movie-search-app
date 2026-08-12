import React from 'react'
import SearchBar from './SearchBar'
import NavBar from './NavBar'
import './Hero.css'
import heroImage from '../assets/hero1.jpg';

const Hero = ({search,setSearch, fetchMovies}) => {
  return (
    <div className="hero-container">
    <section className="hero" 
    style={{ backgroundImage: `url(${heroImage})` }}>
    <div className="hero-overlay"></div>
    <div className="hero-content">
      <p className="hero-label">WELCOME TO MOVIEHUB</p>
        <h1>Something worth <em>staying in</em> for.</h1>
        <p className="hero-description">Browse our collection and find your next great watch.</p>
        <div className="hero-search">
        <SearchBar
        search={search}
        setSearch={setSearch}
        fetchMovies={fetchMovies}
      />
      </div>
      </div>
    </section>
  </div>
  )
}

export default Hero;
