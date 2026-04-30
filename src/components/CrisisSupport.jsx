import React from 'react';
import { PhoneCall, AlertCircle } from 'lucide-react';
import './CrisisSupport.css';

const CrisisSupport = () => {
  return (
    <section className="crisis-support" id="crisis">
      <div className="container">
        <div className="crisis-card">
          <div className="crisis-icon">
            <AlertCircle size={40} color="var(--color-error)" />
          </div>
          <div className="crisis-content">
            <h2 className="crisis-title">Need Immediate Help?</h2>
            <p className="crisis-message">
              "If you are feeling overwhelmed or unsafe, please reach out immediately. You are not alone."
            </p>
            <div className="helpline">
              <span className="helpline-label">Kiran Mental Health Helpline (India):</span>
              <a href="tel:18005990019" className="helpline-number">
                <PhoneCall size={20} />
                1800-599-0019
              </a>
            </div>
            <p className="crisis-subtext">Available 24/7. It's safe, free, and confidential.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrisisSupport;
