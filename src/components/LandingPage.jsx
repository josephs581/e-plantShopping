import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <div className="tagline">Welcome to Paradise Nursery</div>
        <p className="company-description">
          Welcome to Paradise Nursery, where green meets serenity! We are passionate about bringing nature closer to you. Our mission is to provide a wide range of high-quality plants that will transform your living spaces into lush, green paradises. From air-purifying plants to beautiful flowering varieties, we have something for every plant lover. Explore our collection and let us help you create your perfect green sanctuary.
        </p>
        <button className="get-started-button" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;