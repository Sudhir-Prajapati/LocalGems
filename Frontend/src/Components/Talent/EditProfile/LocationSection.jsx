import React from 'react';
import { MapPin } from 'lucide-react';

const LocationSection = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h3 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
      <MapPin className="text-purple-600" /> Location & Contact
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InputGroup label="City" placeholder="Ahmedabad" />
      <InputGroup label="State" placeholder="Gujarat" />
      <InputGroup label="Country" placeholder="India" />
      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Travel Availability</label>
        <select className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-700 focus:ring-2 focus:ring-purple-500">
          <option>Available to Travel</option>
          <option>Local Only</option>
        </select>
      </div>
    </div>
  </div>
);

const InputGroup = ({ label, placeholder }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type="text" 
      placeholder={placeholder}
      className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-700 focus:ring-2 focus:ring-purple-500 transition-all"
    />
  </div>
);

export default LocationSection;