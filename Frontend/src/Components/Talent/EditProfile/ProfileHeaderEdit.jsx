import {
  Sparkles, Camera
} from 'lucide-react';

const ProfileHeaderEdit = ({ data, onChange }) => (
  <div className="flex items-center gap-8">
    <div className="relative group">
      <div className="w-32 h-32 rounded-[3rem] bg-indigo-100 overflow-hidden ring-8 ring-white shadow-2xl relative">
        <img
          src={
            data.profilePicPreview ||   
            data.profilePic ||          
            "https://via.placeholder.com/150"
          }

          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          alt="Avatar"
        />
        <label className="absolute inset-0 bg-indigo-600/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer backdrop-blur-[2px]">
          <Camera className="text-white mb-1" size={24} />
          <span className="text-[10px] text-white font-black uppercase">Change</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onChange("profilePic", e.target.files[0])}
          />
        </label>
      </div>
      <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-2xl shadow-lg border-4 border-white">
        <Sparkles size={16} />
      </div>
    </div>

    <div>
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Profile</h1>
      <p className="text-slate-400 font-bold flex items-center gap-2 uppercase text-[10px] tracking-[0.2em] mt-1">
        Professional Account <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
      </p>
    </div>
  </div>
);

export default ProfileHeaderEdit;