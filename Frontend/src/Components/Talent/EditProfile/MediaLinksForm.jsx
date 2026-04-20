import { Instagram, Video, Youtube } from 'lucide-react';

const MediaLinksForm = ({ data = {}, onChange, errors = {} }) => (
  <div className="space-y-8">
    <SectionTitle 
      title="Media & Portfolio" 
      subtitle="Visual proof of your incredible talent" 
    />

    <div className="space-y-4">

      {/* 🔥 INSTAGRAM */}
      <SocialInput
        icon={<Instagram className="text-pink-500" />}
        label="Instagram Profile URL"
        placeholder="https://instagram.com/yourhandle"
        value={data.instagramLink || ""}
        onChange={(e) => onChange("instagramLink", e.target.value)}
        error={errors.instagramLink}
      />

      {/* 🔥 YOUTUBE */}
      <SocialInput
        icon={<Youtube className="text-red-500" />}
        label="YouTube Channel URL"
        placeholder="https://youtube.com/yourchannel"
        value={data.youtubeLink || ""}
        onChange={(e) => onChange("youtubeLink", e.target.value)}
        error={errors.youtubeLink}
      />
    </div>

    {/* 🔥 DEMO VIDEO */}
    <div className="mt-10">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
        Featured Demo Video
      </label>

      <label className="mt-4 border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 flex flex-col items-center justify-center group hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer">

        <input
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => onChange("demoVideo", e.target.files[0])}
        />

        <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
          <Video size={28} />
        </div>

        <p className="font-black text-slate-900">
          {data.demoVideo ? "Change Demo Video" : "Upload Demo Video"}
        </p>

        <p className="text-xs text-slate-400 font-bold mt-1">
          MP4 or MOV preferred (Max 50MB)
        </p>
      </label>
    </div>
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-8">
    <h3 className="text-2xl font-black text-slate-900">{title}</h3>
    <p className="text-sm text-slate-400 font-bold">{subtitle}</p>
  </div>
);

const SocialInput = ({ icon, label, placeholder, value, onChange, error }) => (
  <div className="group">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 group-focus-within:text-indigo-600">
      {label}
    </p>

    <div
      className={`flex items-center gap-4 rounded-2xl p-4 transition-all ${
        error
          ? "border border-red-400 bg-red-50"
          : "bg-slate-50 border border-transparent group-focus-within:border-indigo-100 group-focus-within:bg-white"
      }`}
    >
      <div className="p-2 bg-white rounded-xl shadow-sm">
        {icon}
      </div>

      <input
        type="text"
        placeholder={placeholder}
        value={value || ""}
        onChange={onChange}
        className="bg-transparent border-none focus:ring-0 w-full font-bold text-slate-700"
      />
    </div>

    {error && (
      <p className="text-[10px] text-red-500 font-bold ml-1">
        {error}
      </p>
    )}
  </div>
);

export default MediaLinksForm;