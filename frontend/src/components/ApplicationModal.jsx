import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function ApplicationModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-[5%] md:top-[10%] left-[5%] md:left-[25%] w-[90%] md:w-[50%] max-h-[90vh] bg-white z-50 overflow-y-auto p-8 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-black">
              <h2 className="text-3xl font-serif uppercase tracking-widest">Join Us</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition cursor-pointer">
                <X size={24} />
              </button>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                  <input type="text" className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                  <input type="text" className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                  <input type="email" className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Height (CM)</label>
                  <input type="number" className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition" />
                </div>
              </div>

              <div className="pt-6">
                <h3 className="text-sm uppercase tracking-widest mb-4">Digitals (4 Required)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-[3/4] border border-dashed border-gray-300 hover:border-black transition flex flex-col items-center justify-center cursor-pointer bg-gray-50 group">
                      <span className="text-xs text-gray-400 font-sans tracking-wider uppercase group-hover:text-black">Upload</span>
                    </div>
                  ))}
                </div>
              </div>

              <button type="button" className="w-full bg-black text-white py-4 mt-8 uppercase tracking-widest text-sm hover:bg-gray-800 transition">
                Submit Application
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
