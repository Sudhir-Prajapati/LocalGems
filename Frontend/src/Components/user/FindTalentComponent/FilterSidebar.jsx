import React, { useEffect, useState } from 'react';
import {
  Filter, Star, MapPin, IndianRupee,
  Clock, GraduationCap, Mic2, ChevronDown
} from 'lucide-react';
import { useAuth } from "../../../context/AuthContext";
import { stateCityMap } from "../../../Data/data";
import { useNavigate } from 'react-router-dom';

const FilterSidebar = () => {

  const [budget, setBudget] = useState(2500);
  const [experience, setExperience] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [availability, setAvailability] = useState("");

  const { user } = useAuth();
  const userState = user?.state;
  const cities = stateCityMap[userState] || [];
  const navigate = useNavigate();


  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  // KEEP OLD VALUES
  const skill = params.get("skill") || "";
  const state = params.get("state") || "";

  // UPDATE NEW VALUES
  if (selectedCity) params.set("city", selectedCity);
  else params.delete("city");

  if (budget !== 2500) params.set("price", budget);
  else params.delete("price");

  if (experience) params.set("experience", experience);
  else params.delete("experience");

  // KEEP skill + state
  if (skill) params.set("skill", skill);
  if (state) params.set("state", state);

  navigate(`/find-talent?${params.toString()}`);

}, [selectedCity, budget, experience]);

const handleReset = () => {
  setBudget(2500);
  setExperience("");
  setSelectedCity("");

  navigate("/find-talent");
};


  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="bg-white rounded-[2rem] border border-gray-100 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.02)] sticky top-28">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="flex items-center gap-2 font-black text-gray-900 text-lg tracking-tight">
            <Filter size={20} className="text-purple-600" /> Filters
          </h3>
          <button onClick={handleReset} className="text-[11px] font-bold text-purple-600 uppercase tracking-widest hover:underline">
            Reset All
          </button>
        </div>

        {/* 🎯 Skill Type */}
        {/* <div className="mb-8">
          <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            <Mic2 size={14} /> Skill Type
          </h4>
          <div className="space-y-3">
            {['Singer', 'Dancer', 'Musician'].map((skill) => (
              <label key={skill} className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-5 h-5 rounded-md border-gray-200 text-purple-600 focus:ring-purple-500 cursor-pointer" />
                <span className="text-[14px] font-bold text-gray-600 group-hover:text-purple-600 transition-colors">{skill}</span>
              </label>
            ))}
          </div>
        </div> */}

        {/* 📍 Location */}
        <div className="mb-8">
          <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            <MapPin size={14} /> Location
          </h4>
          <div className="space-y-3">
            {cities.map((city) => (
              <label key={city} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="city"
                  value={city}
                  checked={selectedCity === city} 
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="w-5 h-5"
                />
                <span className="text-[14px] font-bold text-gray-600">
                  {city}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* ⭐ Rating */}
        {/* <div className="mb-8">
            <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
              <Star size={14} /> Rating
            </h4>
            <div className="space-y-3">
              {[4, 3].map((num) => (
                <label key={num} className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="rating" className="w-5 h-5 border-gray-200 text-purple-600 focus:ring-purple-500 cursor-pointer" />
                  <div className="flex items-center gap-1">
                    <span className="text-[14px] font-bold text-gray-600 group-hover:text-purple-600">{num}★ & above</span>
                  </div>
                </label>
              ))}
            </div>
          </div> */}

        {/* 💰 Budget Slider */}
        <div className="mb-8">
          <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            <IndianRupee size={14} /> Budget
          </h4>
          <input
            type="range"
            min="500"
            max="5000"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full h-1.5 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
          <div className="flex justify-between mt-3">
            <span className="text-[13px] font-bold text-gray-400">₹500</span>
            <span className="text-[14px] font-black text-purple-600">₹{budget}</span>
          </div>
        </div>

        {/* 🕒 Availability */}
        {/* <div className="mb-8">
          <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            <Clock size={14} /> Availability
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {['Weekends', 'Full-time'].map((time) => (
              <button onClick={() => setAvailability(time)} key={time} className="text-left px-4 py-2.5 rounded-xl border border-gray-100 text-[13px] font-bold text-gray-600 hover:border-purple-200 hover:bg-purple-50 transition-all">
                {time}
              </button>
            ))}
          </div>
        </div> */}

        {/* 🎯 Experience Level */}
        <div>
          <h4 className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            <GraduationCap size={14} /> Experience
          </h4>
          <div className="relative group">
            <select onChange={(e) => setExperience(e.target.value)} className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-100 bg-gray-50 text-[14px] font-bold text-gray-700 outline-none appearance-none cursor-pointer focus:border-purple-300 transition-all">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Expert</option>
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

      </div>
    </aside>
  );
};

export default FilterSidebar;