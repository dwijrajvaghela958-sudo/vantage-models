import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterBar from './FilterBar';
import ModelStatsSidebar from './ModelStatsSidebar';

const MOCK_MODELS = [
  { id: 1, name: 'ALEXA Y.', height: "5'10\"", gender: 'WOMEN', category: 'EDITORIAL', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', stats: {bust:'32"', waist:'24"', hips:'34"', shoe:'9', hair:'Brown', eyes:'Hazel'} },
  { id: 2, name: 'JORDAN M.', height: "6'2\"", gender: 'MEN', category: 'RUNWAY', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80', stats: {bust:'38"', waist:'30"', hips:'38"', shoe:'11', hair:'Black', eyes:'Brown'} },
  { id: 3, name: 'SOPHIA K.', height: "5'9\"", gender: 'WOMEN', category: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80', stats: {bust:'34"', waist:'26"', hips:'36"', shoe:'8', hair:'Blonde', eyes:'Blue'} },
  { id: 4, name: 'ELIAS R.', height: "6'1\"", gender: 'MEN', category: 'EDITORIAL', img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&q=80', stats: {bust:'40"', waist:'32"', hips:'40"', shoe:'10.5', hair:'Brown', eyes:'Green'} },
  { id: 5, name: 'MIA V.', height: "5'11\"", gender: 'WOMEN', category: 'RUNWAY', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', stats: {bust:'32"', waist:'23"', hips:'34"', shoe:'9.5', hair:'Red', eyes:'Green'} },
  { id: 6, name: 'LEO T.', height: "6'0\"", gender: 'MEN', category: 'COMMERCIAL', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', stats: {bust:'39"', waist:'31"', hips:'39"', shoe:'10', hair:'Blonde', eyes:'Blue'} },
];

export default function ModelGrid() {
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedModel, setSelectedModel] = useState(null);

  const filteredModels = MOCK_MODELS.filter(m => {
    if (genderFilter !== 'ALL' && m.gender !== genderFilter) return false;
    if (categoryFilter !== 'ALL' && m.category !== categoryFilter) return false;
    return true;
  });

  return (
    <div className="w-full bg-white relative pb-24" id="models">
      <FilterBar 
        genderFilter={genderFilter} 
        setGenderFilter={setGenderFilter} 
        categoryFilter={categoryFilter} 
        setCategoryFilter={setCategoryFilter} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 masonry-grid">
        <AnimatePresence>
          {filteredModels.map(model => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={model.id}
              className="relative group cursor-pointer overflow-hidden pb-[133.33%] bg-gray-100"
              onClick={() => setSelectedModel(model)}
            >
              <img 
                src={model.img} 
                alt={model.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 model-card-hover-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-serif text-xl tracking-widest">{model.name}</h3>
                <p className="text-gray-300 font-sans text-xs tracking-wider">{model.height} / {model.category}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <ModelStatsSidebar model={selectedModel} onClose={() => setSelectedModel(null)} />
    </div>
  );
}
