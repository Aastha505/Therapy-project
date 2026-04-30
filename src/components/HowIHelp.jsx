import React from 'react';
import { Coffee, Ear, HeartHandshake } from 'lucide-react';
import './HowIHelp.css';

const HowIHelp = () => {
  return (
    <section className="how-i-help" id="approach">
      <div className="container">
        <h2 className="section-title">How I Help</h2>
        <p className="section-subtitle">
          My counselling approach is rooted in empathy, evidence-based practices, and a deep respect for your personal journey.
        </p>

        <div className="approach-grid">
          <div className="approach-card">
            <div className="approach-icon"><Ear size={40} /></div>
            <h3>Active & Empathetic Listening</h3>
            <p>
              I provide a space where you are truly heard without judgment. Sometimes, simply narrating your 
              story in a safe environment is the first profound step toward healing.
            </p>
          </div>

          <div className="approach-card">
            <div className="approach-icon"><HeartHandshake size={40} /></div>
            <h3>Collaborative Healing</h3>
            <p>
              Therapy is not about me giving you advice; it's a partnership. We work together to uncover your inner 
              strengths and develop coping mechanisms that align with your lifestyle and values.
            </p>
          </div>

          <div className="approach-card">
            <div className="approach-icon"><Coffee size={40} /></div>
            <h3>Safe & Comfortable Environment</h3>
            <p>
              Going to therapy can be daunting. I prioritize making our sessions feel like a warm, supportive refuge 
              from the outside world, ensuring your emotional safety above all else.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowIHelp;
