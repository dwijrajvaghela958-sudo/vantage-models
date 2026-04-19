import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ModelGrid from './components/ModelGrid';
import ApplicationModal from './components/ApplicationModal';

function App() {
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onApplyClick={() => setIsApplicationOpen(true)} />
      <Hero />
      <ModelGrid />
      <ApplicationModal isOpen={isApplicationOpen} onClose={() => setIsApplicationOpen(false)} />
      
      <footer className="bg-black text-white py-12 text-center uppercase tracking-widest text-xs">
        <p>© 2026 VANTAGE MODELS. THE NEW STANDARD.</p>
      </footer>
    </div>
  );
}

export default App;
