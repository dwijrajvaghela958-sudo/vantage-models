import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Plus } from 'lucide-react';

export default function ModelStatsSidebar({ model, onClose }) {
  if (!model) return null;
  const mainImg = model.gallery && model.gallery.length > 0 ? (model.gallery[0].standard_crop_url || model.gallery[0].image) : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80';
  
  return (
    <AnimatePresence>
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
              <h2 className="text-2xl font-serif tracking-widest uppercase">{model.full_name}</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 transition rounded-full cursor-pointer">
                <X size={24} />
              </button>
            </div>

            {/* Comp Card Header View */}
            <div className="p-6 pb-0">
              <div className="aspect-[3/4] relative w-full mb-6">
                <img src={mainImg} alt={model.full_name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>

            {/* Stats Table */}
            <div className="px-6 py-4 bg-white uppercase text-xs tracking-wider border-y border-gray-100 flex flex-wrap gap-x-6 gap-y-4 font-mono">
              <div><span className="text-gray-400 block mb-1">HEIGHT</span>{model.height_cm}cm</div>
              <div><span className="text-gray-400 block mb-1">BUST</span>{model.bust_chest_in}"</div>
              <div><span className="text-gray-400 block mb-1">WAIST</span>{model.waist_in}"</div>
              <div><span className="text-gray-400 block mb-1">HIPS</span>{model.hips_in}"</div>
              <div><span className="text-gray-400 block mb-1">SHOE</span>{model.shoe_size_eu}</div>
              <div><span className="text-gray-400 block mb-1">HAIR</span>{model.hair_color}</div>
              <div><span className="text-gray-400 block mb-1">EYES</span>{model.eye_color}</div>
            </div>

            {/* Polaroids / Digitals Row */}
            <div className="p-6 pb-12">
              <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-4">Digitals</h4>
              <div className="grid grid-cols-3 gap-2">
                {model.gallery && model.gallery.slice(1,4).map((img, i) => (
                    <img key={i} src={img.thumbnail_url || img.image} className="aspect-[3/4] object-cover w-full opacity-80 grayscale hover:grayscale-0 transition" />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto p-6 flex gap-4 bg-gray-50 border-t border-gray-200">
              <a href={`http://127.0.0.1:8000/api/profiles/${model.id}/comp_card/`} target="_blank" rel="noreferrer" className="flex-1 bg-black text-white py-4 uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-800 transition">
                <Download size={16} /> Comp Card
              </a>
              <button className="border border-black hover:bg-black hover:text-white py-4 px-6 transition duration-300 text-black">
                <Plus size={20} />
              </button>
            </div>
          </motion.div>
        </>
    </AnimatePresence>
  );
}
