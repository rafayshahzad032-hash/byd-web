import React from 'react';
import Navbar from '../components/navbar';

const Home = () => {
  return (
    <div className="landing-page">
      <Navbar />
      
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-brand">BYD SHARK 6</div>
          <h1 className="hero-title">Fuel It</h1>
        </div>
      </header>

      {/* Specifications Grid */}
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
    </div>
  );
};

export default Home;
