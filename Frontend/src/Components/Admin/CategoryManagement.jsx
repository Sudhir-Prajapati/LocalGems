import React, { useState } from 'react';
import { 
  Search, Plus, Download, Edit3, Trash2, 
  MoreVertical, CheckCircle2, XCircle, 
  Image as ImageIcon, Filter, X, Save,
  Music, Camera, Palette, Mic2, Video
} from 'lucide-react';

const CategoryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Mock Data
  const [categories, setCategories] = useState([
    { id: 1, name: 'Singers', icon: <Mic2 />, desc: 'Vocalists for weddings, concerts, and studio recordings.', status: 'Active', created: '12 Jan 2026', count: 45 },
    { id: 2, name: 'Photographers', icon: <Camera />, desc: 'Professional event and portrait photography specialists.', status: 'Active', created: '15 Jan 2026', count: 32 },
    { id: 3, name: 'Dancers', icon: <Music />, desc: 'Choreographers and performers for stage shows.', status: 'Inactive', created: '20 Feb 2026', count: 18 },
    { id: 4, name: 'Graphic Designers', icon: <Palette />, desc: 'Visual artists for branding and digital media.', status: 'Active', created: '05 Mar 2026', count: 24 },
  ]);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this category? This might affect linked talents.")) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setCategories(categories.map(c => 
      c.id === id ? { ...c, status: c.status === 'Active' ? 'Inactive' : 'Active' } : c
    ));
  };

  const openModal = (category = null) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (statusFilter === 'All' || c.status === statusFilter)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* 📁 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Categories Management</h1>
          <p className="text-slate-500 font-bold mt-1 text-sm">Organize and define services available on LocalGems</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl font-black text-xs text-slate-600 hover:bg-slate-50 transition-all">
            <Download size={16}/> Export
          </button>
          <button 
            onClick={() => openModal()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-xs hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            <Plus size={16}/> Add Category
          </button>
        </div>
      </div>

      {/* 🔍 2. SEARCH + FILTERS */}
      <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search category name..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {['All', 'Active', 'Inactive'].map(f => (
            <button 
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                ${statusFilter === f ? 'bg-[#0F172A] text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* 📄 4. CATEGORY LIST */}
      <div className="grid grid-cols-1 gap-4">
        {filteredCategories.length > 0 ? (
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">📁 Category</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">📄 Description</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">📊 Status</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredCategories.map((cat) => (
                  <tr key={cat.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          {React.cloneElement(cat.icon, { size: 20 })}
                        </div>
                        <div>
                          <p className="font-black text-slate-900">{cat.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{cat.count} Talents Linked</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 max-w-xs">
                      <p className="text-xs font-bold text-slate-500 line-clamp-2 leading-relaxed">
                        {cat.desc}
                      </p>
                    </td>
                    <td className="p-6">
                      <button 
                        onClick={() => toggleStatus(cat.id)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all
                          ${cat.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                            : 'bg-slate-50 text-slate-400 border-slate-100'}`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${cat.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></div>
                        {cat.status}
                      </button>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openModal(cat)} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Edit3 size={16}/></button>
                        <button onClick={() => handleDelete(cat.id)} className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><Trash2 size={16}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border-2 border-dashed border-slate-100 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mx-auto mb-4">
              <ImageIcon size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-800">No categories found</h3>
            <p className="text-slate-400 font-bold text-sm mt-1">Try adjusting your search or add a new service category.</p>
          </div>
        )}
      </div>

      {/* ➕ 3. ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-2xl font-black text-slate-900">{editingCategory ? 'Edit' : 'Add'} Category</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-all"><X size={20}/></button>
            </div>
            
            <form className="p-8 space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Category Name</label>
                <input 
                  type="text" 
                  defaultValue={editingCategory?.name}
                  placeholder="e.g. Singer, Photographer..." 
                  className="w-full mt-2 px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Description</label>
                <textarea 
                  rows="3"
                  defaultValue={editingCategory?.desc}
                  placeholder="Describe the service category..."
                  className="w-full mt-2 px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Icon Select</label>
                  <button type="button" className="w-full mt-2 p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center gap-3 text-slate-400 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all font-bold text-xs">
                    <ImageIcon size={18}/> Choose Icon
                  </button>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Initial Status</label>
                  <select className="w-full mt-2 px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black text-xs hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-2"
                >
                  <Save size={16}/> {editingCategory ? 'Update' : 'Create'} Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagement;