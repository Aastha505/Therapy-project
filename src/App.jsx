import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CrisisSupport from './components/CrisisSupport';
import About from './components/About';
import Services from './components/Services';
import HowIHelp from './components/HowIHelp';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <About />
        <CrisisSupport />
        <Services />
        <HowIHelp />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
