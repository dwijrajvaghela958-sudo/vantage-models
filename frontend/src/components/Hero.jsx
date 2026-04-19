import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex flex-col md:flex-row bg-black text-white">
      {/* Left side Abstract Animation instead of Image */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden bg-black flex items-center justify-center border-r border-gray-900">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 0.4, scale: 1.1 }}
           transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
           className="absolute w-[150%] h-[150%] bg-gradient-to-tr from-gray-900 via-black to-zinc-900 blur-3xl rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, letterSpacing: '0em' }}
          animate={{ opacity: 0.1, letterSpacing: '0.3em' }}
          transition={{ duration: 3, delay: 0.5, ease: "easeOut" }}
        >
           <h1 className="text-[12vh] md:text-[8vw] font-serif text-white select-none pointer-events-none uppercase" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
             Vantage
           </h1>
        </motion.div>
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
