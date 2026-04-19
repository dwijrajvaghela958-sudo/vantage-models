import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onApplyClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed w-full z-50 transition-colors duration-300 ${
    scrolled ? 'bg-white text-black shadow-sm' : 'bg-transparent text-white'
  }`;

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-serif tracking-widest sm:tracking-[0.2em]">VANTAGE</h1>
          </div>
          <div className="hidden md:ml-6 md:flex md:space-x-8 text-xs lg:text-sm uppercase tracking-widest font-sans items-center">
            <a href="#models" className="hover:text-gray-400 transition">New Faces</a>
            <a href="#models" className="hover:text-gray-400 transition">Women</a>
            <a href="#models" className="hover:text-gray-400 transition">Men</a>
            <a href="#models" className="hover:text-gray-400 transition">Curve</a>
            <a href="#" className="hover:text-gray-400 transition">About</a>
            <button onClick={onApplyClick} className="border border-current px-4 py-2 hover:bg-black hover:text-white transition cursor-pointer text-xs">
              Apply
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-current focus:outline-none cursor-pointer">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white text-black absolute top-20 left-0 w-full shadow-lg border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center uppercase tracking-widest text-sm">
            <a href="#models" onClick={() => setIsOpen(false)} className="block px-3 py-4 hover:bg-gray-100">New Faces</a>
            <a href="#models" onClick={() => setIsOpen(false)} className="block px-3 py-4 hover:bg-gray-100">Women</a>
            <a href="#models" onClick={() => setIsOpen(false)} className="block px-3 py-4 hover:bg-gray-100">Men</a>
            <a href="#models" onClick={() => setIsOpen(false)} className="block px-3 py-4 hover:bg-gray-100">Curve</a>
            <a href="#" onClick={() => setIsOpen(false)} className="block px-3 py-4 hover:bg-gray-100">About</a>
            <button onClick={() => { setIsOpen(false); onApplyClick(); }} className="block w-full px-3 py-4 bg-black text-white hover:bg-gray-800">Apply</button>
          </div>
        </div>
      )}
    </nav>
  );
}
