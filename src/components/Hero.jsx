import React from 'react';
import profilePic from '../assets/dr-sheetal.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-subtitle">Dr. Sheetal Gupta</span>
          <h1 className="hero-title">
            "You are not alone. <br className="desktop-break" />
            <span className="text-highlight">Healing begins with being heard.</span>"
          </h1>
          <p className="hero-description delay-100">
            A safe, non-judgmental space for you to share, heal, and grow. 
            Together, we can navigate your emotional distress and find a path forward.
          </p>
          <div className="hero-actions delay-200">
            <a href="#contact" className="btn btn-primary">Book a Session</a>
            <a href="#crisis" className="btn btn-secondary">Get Help Now</a>
          </div>
        </div>
        <div className="hero-image-wrapper animate-fade-in delay-300">
          <div className="hero-circle-shape"></div>
          <div className="hero-image-container">
            <img src={profilePic} alt="Dr. Sheetal Gupta" className="hero-photo" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
