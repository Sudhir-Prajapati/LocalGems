const SkillsSection = () => (
  <div className="space-y-8 animate-in fade-in">
    <h3 className="text-2xl font-black text-gray-900">Experience & Category</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Primary Category</label>
        <select className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-700">
          <option>Singer</option>
          <option>Dancer</option>
          <option>Musician</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Experience Level</label>
        <div className="flex gap-2">
          {['Beginner', 'Intermediate', 'Expert'].map(level => (
            <button key={level} className={`flex-1 py-3 rounded-xl text-xs font-black border transition-all ${level === 'Expert' ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-400 border-gray-100'}`}>
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default SkillsSection;