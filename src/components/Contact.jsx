import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>Take the First Step</h2>
          <p className="section-subtitle">
            Reaching out is often the hardest part, but you don't have to do it alone. Send me a message or give me a call, and we can begin the journey together.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon"><Mail size={24} /></div>
              <div>
                <h4>Email</h4>
                <a href="mailto:drsheetalgupta@gmail.com">drsheetalgupta@gmail.com</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><Phone size={24} /></div>
              <div>
                <h4>Phone</h4>
                <a href="tel:+91 9752525858">+91 9752525858</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><MapPin size={24} /></div>
              <div>
                <h4>Location</h4>
                <p>Available for Online & Offline Counselling</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="How would you like me to address you?" required />
            </div>

            <div className="form-group">
              <label htmlFor="contact-info">Email or Phone Number</label>
              <input type="text" id="contact-info" placeholder="Where can I reach you safely?" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message (Optional)</label>
              <textarea id="message" rows="4" placeholder="Feel free to share what's on your mind..."></textarea>
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              Send Message
            </button>
            <p className="form-note">Your information is completely confidential and secure.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
