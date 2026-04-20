import React from 'react';
import { Image as ImageIcon, Plus, ExternalLink } from 'lucide-react';

const PortfolioPreview = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex justify-between items-center">
      <h3 className="text-2xl font-black text-gray-900 tracking-tight">Portfolio Preview</h3>
      <button className="flex items-center gap-2 text-sm font-black text-purple-600 px-5 py-2.5 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
        Manage Full Portfolio <ExternalLink size={14} />
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="aspect-video bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 group hover:border-purple-300 hover:bg-purple-50 transition-all cursor-pointer">
        <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
          <Plus size={24} className="text-purple-500" />
        </div>
        <p className="mt-3 font-bold text-sm uppercase tracking-widest">Add New Item</p>
      </div>
      
      {/* Sample Item */}
      <div className="relative aspect-video rounded-[2rem] overflow-hidden group">
        <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400" className="w-full h-full object-cover" alt="Portfolio" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="bg-white text-gray-900 px-6 py-2 rounded-xl font-black text-xs uppercase">Edit Details</button>
        </div>
      </div>
    </div>
  </div>
);

export default PortfolioPreview;