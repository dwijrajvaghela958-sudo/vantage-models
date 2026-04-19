import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function FilterBar({ genderFilter, setGenderFilter, categoryFilter, setCategoryFilter }) {
  return (
    <div className="w-full border-y border-gray-200 bg-white py-4 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-6 items-center uppercase tracking-widest text-xs font-medium">
        <div className="flex items-center space-x-2 cursor-pointer">
          <span className="text-gray-500">GENDER:</span>
          <select 
            className="bg-transparent uppercase outline-none cursor-pointer"
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
          >
            <option value="ALL">ALL</option>
            <option value="WOMEN">WOMEN</option>
            <option value="MEN">MEN</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2 cursor-pointer">
          <span className="text-gray-500">CATEGORY:</span>
          <select 
            className="bg-transparent uppercase outline-none cursor-pointer"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">ALL</option>
            <option value="EDITORIAL">EDITORIAL</option>
            <option value="COMMERCIAL">COMMERCIAL</option>
            <option value="RUNWAY">RUNWAY</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 cursor-pointer ml-auto">
          <span className="text-gray-500">SORT:</span>
          <select className="bg-transparent uppercase outline-none cursor-pointer">
            <option>NEWEST</option>
            <option>A-Z</option>
          </select>
        </div>
      </div>
    </div>
  );
}
