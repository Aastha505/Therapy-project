import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <h3>Dr. Sheetal Gupta</h3>
          <p className="footer-message">
            "Healing doesn't mean the damage never existed. It means the damage no longer controls your life."
            <br />
            Take your time. Be gentle with yourself. Hope is always entirely possible.
          </p>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dr. Sheetal Gupta. All Rights Reserved.</p>
          <a href="#crisis" className="footer-help-link">Emergency Crisis Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
