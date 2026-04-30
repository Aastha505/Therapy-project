const Methodology = () => {
   return (
     <section id="how-i-help" className="bg-white">
       <div className="container grid grid-2" style={{ alignItems: 'center' }}>
         <div className="animate-fade-up">
           <h2 style={{ fontSize: '2.5rem' }} className="mb-3">How I Help</h2>
           <p className="mb-2">
             Healing is not a destination you have to reach immediately; it is a gentle unfolding. My approach is rooted in empathy, patience, and active listening. 
           </p>
           <p className="mb-3">
             Using evidence-based therapeutic techniques mixed with profound emotional support, we work together to understand the root causes of distress instead of just managing symptoms. 
           </p>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                 <h4 style={{ color: 'var(--text-dark)' }} className="mb-1">1. Compassionate Listening</h4>
                 <p style={{ fontSize: '0.95rem', margin: 0 }}>Creating a totally, judgment-free space where you can share your deepest thoughts safely.</p>
              </div>
              <div>
                 <h4 style={{ color: 'var(--text-dark)' }} className="mb-1">2. Cognitive Restructuring</h4>
                 <p style={{ fontSize: '0.95rem', margin: 0 }}>Gently untangling spirals of overthinking and replacing them with grounding perspectives.</p>
              </div>
              <div>
                 <h4 style={{ color: 'var(--text-dark)' }} className="mb-1">3. Resilience Building</h4>
                 <p style={{ fontSize: '0.95rem', margin: 0 }}>Equipping you with emotional tools to handle life's ongoing stresses and challenges.</p>
              </div>
           </div>
         </div>
         <div className="animate-fade-up delay-200" style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'var(--secondary-color)', borderRadius: '50%', width: '350px', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <h3 style={{color: 'var(--text-light)', opacity: 0.5}}>Growth & Healing</h3>
            </div>
         </div>
       </div>
     </section>
   );
};

export default Methodology;
