import React from 'react';
import { 
  Brain, 
  CloudRain, 
  Users, 
  Sparkles, 
  Activity, 
  Smile, 
  LifeBuoy 
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <Brain size={32} />,
      title: "Anxiety & Overthinking",
      description: "Finding calm amidst the mental noise. Learn tools to ground yourself and manage racing thoughts."
    },
    {
      icon: <CloudRain size={32} />,
      title: "Depression & Emotional Distress",
      description: "A gentle space to process heavy emotions and slowly rebuild your emotional energy and hope."
    },
    {
      icon: <Users size={32} />,
      title: "Relationship & Family Issues",
      description: "Navigating conflicts, improving communication, and fostering healthier boundaries and connections."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Adolescent Mental Health",
      description: "Specialized support for teenage girls facing the unique pressures of growing up, identity, and peers."
    },
    {
      icon: <Activity size={32} />,
      title: "Stress & Life Challenges",
      description: "Coping strategies for burnout, transitions, and the overwhelming demands of daily life."
    },
    {
      icon: <Smile size={32} />,
      title: "Self-esteem & Identity Issues",
      description: "Cultivating self-compassion, understanding your core worth, and embracing who you truly are."
    },
    {
      icon: <LifeBuoy size={32} />,
      title: "Suicide Prevention Support",
      description: "Immediate, non-judgmental crisis support to help you find safety and a reason to stay."
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title">Ways I Can Support You</h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
