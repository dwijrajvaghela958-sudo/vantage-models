import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterBar from './FilterBar';
import ModelStatsSidebar from './ModelStatsSidebar';

export default function ModelGrid() {
  const [models, setModels] = useState([]);
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedModel, setSelectedModel] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/profiles/')
      .then(res => res.json())
      .then(data => {
        setModels(data.results || data);
      })
      .catch(err => console.error(err));
  }, []);

  const filteredModels = models.filter(m => {
    if (genderFilter !== 'ALL' && m.gender !== genderFilter) return false;
    if (categoryFilter !== 'ALL' && m.agency_category !== categoryFilter) return false;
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
          {filteredModels.map(model => {
            const mainImg = model.gallery && model.gallery.length > 0 
                ? model.gallery[0].standard_crop_url || model.gallery[0].image
                : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80';
            
            return (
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
                  src={mainImg} 
                  alt={model.full_name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 model-card-hover-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-serif text-xl tracking-widest">{model.full_name}</h3>
                  <p className="text-gray-300 font-sans text-xs tracking-wider">{model.height_cm}cm / {model.agency_category}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <ModelStatsSidebar model={selectedModel} onClose={() => setSelectedModel(null)} />
    </div>
  );
}
