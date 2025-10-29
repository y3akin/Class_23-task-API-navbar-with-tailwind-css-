import React from 'react'
import Logo from './assets/Logo.png'
import "./nav.css"
const Navbar = () => {
  return (
    <nav >
        <img className='logo' src={Logo} alt="Logo" />

      <div className="search_box">
        <input type='text' id='search' placeholder='Search The Product You Need...'/>
        <button><i className="fa-solid fa-magnifying-glass search_btn"></i></button>
      </div>

      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#category">Category</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
