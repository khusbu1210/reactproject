import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="hero-icon">🐙</div>
        <h1 className="hero-title">GitHub User Search</h1>
        <p className="hero-subtitle">
          Search for GitHub users and discover their profiles, repositories, and contributions
        </p>
        <Link to="/search" className="hero-btn">
          Get Started
        </Link>
      </div>
      <div className="home-features">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Search Users</h3>
          <p>Find any GitHub user by their username</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👤</div>
          <h3>View Profiles</h3>
          <p>See detailed user information including bio, stats, and more</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📁</div>
          <h3>Browse Repos</h3>
          <p>Explore user repositories with language and star information</p>
        </div>
      </div>
    </div>
  );
};

export default Home;