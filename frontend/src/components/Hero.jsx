import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex flex-col md:flex-row bg-black text-white">
      {/* Left side Image */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-full relative">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
          alt="High fashion portrait" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      </div>

      {/* Right side Text */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-full flex flex-col justify-center items-center md:items-start p-8 md:p-16 lg:p-24 bg-black">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-8xl font-serif leading-none mb-6 text-white text-center md:text-left tracking-wider">
            THE NEW <br/> STANDARD
          </h2>
          <p className="text-gray-400 font-sans tracking-wide mb-10 text-sm md:text-base max-w-md text-center md:text-left">
            Representing the world's most compelling faces across fashion, beauty, and culture.
          </p>
          <button className="border border-white text-white px-8 py-4 uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition duration-300 w-full md:w-auto">
            View All Models
          </button>
        </motion.div>
      </div>
    </div>
  );
}
