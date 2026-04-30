import { PhoneAlert } from 'lucide-react';

const Crisis = () => {
  return (
    <section id="crisis" className="bg-white">
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <div style={{ backgroundColor: 'var(--primary-color)', padding: '4rem 2rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
           <div style={{ position: 'absolute', top: '-10px', right: '-20px', opacity: 0.1, color: 'var(--text-dark)' }}>
              <PhoneAlert size={120} />
           </div>
           
           <h2 style={{ fontSize: '2.5rem', color: 'var(--text-dark)' }} className="mb-2">Need Immediate Help?</h2>
           <p className="mb-3" style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>
             You are not alone. If you are in distress, having thoughts of harming yourself, or in immediate danger, please reach out immediately.
           </p>
           
           <div style={{ background: '#fff', padding: '2rem', borderRadius: '16px', display: 'inline-block', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
              <p style={{ textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                 Kiran Mental Health Helpline (India)
              </p>
              <h3 style={{ fontSize: '2rem', color: 'var(--safe-color)', margin: 0 }}>
                📞 1800-599-0019
              </h3>
              <p style={{ margin: 0, marginTop: '0.5rem', fontSize: '0.9rem' }}>Toll-Free, 24/7 Support</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Crisis;
