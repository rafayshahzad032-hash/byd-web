import React from 'react';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="global-navbar">
      <div className="nav-logo">BYD</div>
      <ul className="nav-menu">
        <li><a href="#about">About Us</a></li>
        <li><a href="#vehicles">Vehicles</a></li>
        <li><a href="#technology">Technology</a></li>
        <li><a href="#experience">Experience</a></li>
      </ul>
      <a href="#apply" className="nav-btn">Dealership Application</a>
    </nav>
  );
};

export default Navbar;
