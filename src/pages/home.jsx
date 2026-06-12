import React from 'react';
import Navbar from '../components/navbar';
import '../App.css'; // This line fixes your layout immediately!

// Importing all 6 of your images from your folder structure
import heroBg from '../images/ig 6.webp';
import car1 from '../images/img 1.webp';
import car2 from '../images/img 2.webp';
import car3 from '../images/img 3.webp';
import car4 from '../images/img 4.webp';
import car5 from '../images/img 5.webp';

const Home = () => {
  return (
    <div className="landing-page">
      {/* Global Navigation Bar */}
      <Navbar />
      
      {/* 1. Hero Showcase (Using ig 6.webp) */}
      <header 
        className="hero" 
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(11,11,12,0.85)), url(${heroBg})` }}
      >
        <div className="hero-content">
          <div className="hero-brand">BYD SHARK 6</div>
          <h1 className="hero-title">Fuel It</h1>
        </div>
      </header>

      {/* 2. Specifications Banner Grid */}
      <section className="spec-banner">
        <div className="spec-container">
          <div className="spec-item">
            <h3>Combined Range</h3>
            <p>Up to 800km</p>
            <span>Extended Road Capability</span>
          </div>
          <div className="spec-item">
            <h3>0-100 km/h</h3>
            <p>5.7 sec</p>
            <span>Lightning Fast Sprint</span>
          </div>
          <div className="spec-item">
            <h3>Total Power</h3>
            <p>436 HP</p>
            <span>650 NM Massive Torque</span>
          </div>
          <div className="spec-item">
            <h3>Starting Price</h3>
            <p>PKR 19.95M</p>
            <span>Premium PHEV Value</span>
          </div>
        </div>
      </section>

      {/* 3. Main Feature Showcase (Using img 1.webp) */}
      <section className="feature-section">
        <div className="feature-grid">
          <div className="feature-image">
            <img src={car1} alt="BYD Front Profile" />
          </div>
          <div className="feature-info">
            <h2>Intelligent PHEV Technology</h2>
            <p>
              Experience the absolute pinnacle of dual-motor electric efficiency paired with rugged, uncompromised pickup power. Built with the signature ultra-safe BYD Blade Battery.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Luxury & Interior Layout Split (Using img 2.webp and img 3.webp) */}
      <section className="feature-section">
        <div className="feature-grid reverse">
          <div className="feature-info">
            <h2>Premium Interior Comfort</h2>
            <p>
              Step into a meticulously engineered tech sanctuary. Featuring rotatable central media displays, smart cabin driver assistance, and zero-compromise executive seating.
            </p>
          </div>
          <div className="feature-image">
            <img src={car2} alt="BYD Interior Cockpit" />
          </div>
        </div>
      </section>

      {/* 5. Fleet Gallery Showcase Grid (Using img 4.webp and img 5.webp) */}
      <section className="gallery-section">
        <h2>Explore Every Angle</h2>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src={car3} alt="BYD Profile View" />
            <p>Aerodynamic Silhouette</p>
          </div>
          <div className="gallery-item">
            <img src={car4} alt="BYD Offroad Capability" />
            <p>Advanced AWD Performance</p>
          </div>
          <div className="gallery-item">
            <img src={car5} alt="BYD Tailgate & Cargo" />
            <p>Smart Utility Bed Access</p>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <footer className="global-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>BYD</h2>
            <p>Build Your Dreams. Leading the premium electric vehicle transition across Pakistan.</p>
          </div>
          <div className="footer-links">
            <h4>Vehicles</h4>
            <ul>
              <li><a href="#shark">BYD Shark 6</a></li>
              <li><a href="#seal">BYD Seal</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 BYD Pakistan. All rights reserved.</p>
          <p>Designed with React JS</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;