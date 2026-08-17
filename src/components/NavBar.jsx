import React from 'react'
import { Link } from "react-router-dom";
import './NavBar.css'


const NavBar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Explore</Link></li>
        <li><Link to="/movies">Movies</Link></li>
        <li><Link to="/Watchlist">Watchlist</Link></li>

      </ul>
    </nav>
  )
}

export default NavBar
