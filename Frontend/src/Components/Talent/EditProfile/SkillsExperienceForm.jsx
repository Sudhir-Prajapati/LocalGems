import {
  DollarSign
} from 'lucide-react';
import { talentCategories } from "../../../Data/data";

const SkillsExperienceForm = ({ data = {}, onChange, errors = {} }) => (
  <div className="space-y-10">

    <SectionTitle 
      title="Work Details" 
      subtitle="How you present your professional services" 
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* 🔥 PRIMARY SKILL */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Primary Skill / Category
        </label>

        <select
          value={data.primarySkill || ""}
          onChange={(e) => onChange("primarySkill", e.target.value)}
          className={`w-full rounded-2xl p-4 font-bold ${
            errors.primarySkill ? "border border-red-400 bg-red-50" : "bg-slate-50"
          }`}
        >
          <option value="">Select your talent...</option>

          {talentCategories.map((group) => (
            <optgroup key={group.category} label={group.category}>
              {group.options.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </optgroup>
          ))}
        </select>

        {errors.primarySkill && (
          <p className="text-[10px] text-red-500 font-bold ml-1">
            {errors.primarySkill}
          </p>
        )}
      </div>

      {/* 🔥 EXPERIENCE LEVEL */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Experience Level
        </label>

        <div className="flex gap-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-100">
          {['Beginner', 'Intermediate', 'Expert'].map(level => (
            <button
              key={level}
              type="button"
              onClick={() => onChange('expLevel', level)}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${
                data.expLevel === level
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-400'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {errors.expLevel && (
          <p className="text-[10px] text-red-500 font-bold ml-1">
            {errors.expLevel}
          </p>
        )}
      </div>

      {/* 🔥 HOURLY RATE */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Hourly Rate (INR)
        </label>

        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <DollarSign size={18} />
          </div>

          <input
            type="number"
            value={data.hourlyRate || ""}
            onChange={(e) => onChange("hourlyRate", e.target.value)}
            className={`w-full rounded-2xl p-4 pl-12 font-bold ${
              errors.hourlyRate ? "border border-red-400 bg-red-50" : "bg-slate-50"
            }`}
          />
        </div>

        {errors.hourlyRate && (
          <p className="text-[10px] text-red-500 font-bold ml-1">
            {errors.hourlyRate}
          </p>
        )}
      </div>

      {/* 🔥 TRAVEL POLICY */}
      <div className="space-y-3">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Travel Policy
        </label>

        <select
          value={data.travel || ""}
          onChange={(e) => onChange("travel", e.target.value)}
          className={`w-full rounded-2xl p-4 font-bold ${
            errors.travel ? "border border-red-400 bg-red-50" : "bg-slate-50"
          }`}
        >
          <option value="">Select travel preference</option>
          <option>Within City Only</option>
          <option>Across Other States</option>
          <option>Worldwide / International</option>
        </select>

        {errors.travel && (
          <p className="text-[10px] text-red-500 font-bold ml-1">
            {errors.travel}
          </p>
        )}
      </div>
    </div>

    {/* 🔥 SUMMARY */}
    <div className="space-y-3">
      <div className="flex justify-between">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
          Professional Summary
        </label>
        <span className="text-[10px] font-bold text-indigo-500">
          Min 20 characters
        </span>
      </div>

      <textarea
        value={data.summary || ""}
        onChange={(e) => onChange("summary", e.target.value)}
        className={`w-full rounded-[2rem] p-6 font-medium h-32 resize-none ${
          errors.summary ? "border border-red-400 bg-red-50" : "bg-slate-50"
        }`}
      />

      {errors.summary && (
        <p className="text-[10px] text-red-500 font-bold ml-1">
          {errors.summary}
        </p>
      )}
    </div>
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-8">
    <h3 className="text-2xl font-black text-slate-900">{title}</h3>
    <p className="text-sm text-slate-400 font-bold">{subtitle}</p>
  </div>
);

export default SkillsExperienceForm;