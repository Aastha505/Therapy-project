import React from 'react';
import { Award, GraduationCap, Heart, ShieldCheck } from 'lucide-react';
import profilePic from '../assets/dr-sheetal.jpg';
import './About.css';

const About = () => {
  const credentials = [
    { icon: <GraduationCap size={24} />, text: "PhD in Education" },
    { icon: <Award size={24} />, text: "NET Qualified" },
    { icon: <Heart size={24} />, text: "Specialization in CBT, Trauma & Grief Therapy" },
    { icon: <ShieldCheck size={24} />, text: "Barkatullah University, Bhopal" }
  ];

  return (
    <section className="about" id="about">
      <div className="container about-container">
        <div className="about-image-wrapper">
          <div className="about-image-bg"></div>
          <div className="about-image-container">
            <img src={profilePic} alt="Dr. Sheetal Gupta" className="about-photo" />
          </div>
        </div>
        
        <div className="about-content">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            Meet Dr. Sheetal Gupta
          </h2>
          <h3 className="about-roles">
            CBT Practitioner • Trauma & Grief Therapist • Suicide Prevention Gatekeeper
          </h3>
          
          <div className="about-text">
            <p>
              Hi, I am Dr. Sheetal. I believe that true healing begins in a space where you feel completely safe, 
              listened to, and emotionally held. My life's purpose is to walk alongside individuals during their 
              most difficult moments, helping them rediscover their innate resilience and hope.
            </p>
            <p>
              With extensive academic background and deeply rooted empathy, I focus on creating a trusting environment. 
              Whether you are dealing with profound crisis or everyday struggles, I am here to ensure you never 
              have to walk this path alone.
            </p>
          </div>

          <div className="credentials-grid">
            {credentials.map((cred, index) => (
              <div className="credential-item" key={index}>
                <div className="credential-icon">{cred.icon}</div>
                <span className="credential-text">{cred.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
