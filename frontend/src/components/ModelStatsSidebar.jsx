import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Plus } from 'lucide-react';

export default function ModelStatsSidebar({ model, onClose }) {
  return (
    <AnimatePresence>
      {model && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-50 overflow-y-auto shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="text-2xl font-serif tracking-widest uppercase">{model.name}</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 transition rounded-full cursor-pointer">
                <X size={24} />
              </button>
            </div>

            {/* Comp Card Header View */}
            <div className="p-6 pb-0">
              <div className="aspect-[3/4] relative w-full mb-6">
                <img src={model.img} alt={model.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>

            {/* Stats Table */}
            <div className="px-6 py-4 bg-white uppercase text-xs tracking-wider border-y border-gray-100 flex flex-wrap gap-x-6 gap-y-4 font-mono">
              <div><span className="text-gray-400 block mb-1">HEIGHT</span>{model.height}</div>
              <div><span className="text-gray-400 block mb-1">BUST</span>{model.stats.bust}</div>
              <div><span className="text-gray-400 block mb-1">WAIST</span>{model.stats.waist}</div>
              <div><span className="text-gray-400 block mb-1">HIPS</span>{model.stats.hips}</div>
              <div><span className="text-gray-400 block mb-1">SHOE</span>{model.stats.shoe}</div>
              <div><span className="text-gray-400 block mb-1">HAIR</span>{model.stats.hair}</div>
              <div><span className="text-gray-400 block mb-1">EYES</span>{model.stats.eyes}</div>
            </div>

            {/* Polaroids / Digitals Row */}
            <div className="p-6 pb-12">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Digitals</h4>
              <div className="grid grid-cols-3 gap-2">
                <img src={model.img} className="aspect-[3/4] object-cover w-full opacity-80 grayscale hover:grayscale-0 transition" />
                <img src={model.img} className="aspect-[3/4] object-cover w-full opacity-80 grayscale hover:grayscale-0 transition" />
                <img src={model.img} className="aspect-[3/4] object-cover w-full opacity-80 grayscale hover:grayscale-0 transition" />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto p-6 flex gap-4 bg-gray-50 border-t border-gray-200">
              <button className="flex-1 bg-black text-white py-4 uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-800 transition">
                <Download size={16} /> Comp Card
              </button>
              <button className="border border-black hover:bg-black hover:text-white py-4 px-6 transition duration-300 text-black">
                <Plus size={20} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
