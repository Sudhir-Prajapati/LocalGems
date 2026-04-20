const BioSection = () => (
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">About / Bio</label>
      <span className="text-[10px] text-gray-400 font-bold">500 characters left</span>
    </div>
    <textarea 
      className="w-full bg-gray-50 border-none rounded-3xl p-6 font-medium text-gray-700 focus:ring-2 focus:ring-purple-500 h-40 resize-none"
      placeholder="Describe your talent, experience and style..."
    ></textarea>
  </div>
);

export default BioSection;