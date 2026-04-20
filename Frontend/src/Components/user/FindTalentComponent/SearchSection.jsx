import React, { useEffect, useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
// import { skills, indianStates } from "../../../Data/data";
import { useNavigate } from 'react-router-dom';
import { stateCityMap, talentCategories } from "../../../Data/data";
import { useLocation } from "react-router-dom";


const SearchSection = () => {

  const [skill, setSkill] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const indianStates = Object.keys(stateCityMap);
  const [cities, setCities] = useState([]);
  const skills = talentCategories.flatMap(group => group.options);

  const locationHook = useLocation();

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(
      `/find-talent?skill=${encodeURIComponent(skill)}&state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}`
    );
  };

  useEffect(() => {
    const params = new URLSearchParams(locationHook.search);

    const skillParam = params.get("skill") || "";
    const stateParam = params.get("state") || "";
    const cityParam = params.get("city") || "";

    setSkill(skillParam);
    setState(stateParam);

    // set cities based on state
    if (stateParam) {
      const stateCities = stateCityMap[stateParam] || [];
      setCities(stateCities);

      if (cityParam) {
        setCity(cityParam);
      }
    } else {
      setCities([]);
      setCity("");
    }

  }, [locationHook.search]);

  return (
    <section className="max-w-7xl mx-auto mb-10 px-4">
      {/* Container with Glassmorphism & Soft Shadow */}
      <div className="bg-white p-2.5 rounded-[24px] shadow-[0_20px_50px_rgba(147,51,234,0.06)] flex flex-col md:flex-row items-center gap-2 border border-purple-50">

        {/* Left: Main Search Input */}
        <div className="flex-1 flex items-center px-5 gap-4 w-full border-b md:border-b-0 md:border-r border-gray-100 py-4 group">
          <Search className="text-purple-500 group-focus-within:scale-110 transition-transform duration-200" size={22} />
          <select
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full outline-none font-bold"
          >
            <option value="">All Skills</option>
            {skills.map((s, i) => (
              <option key={i} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Center: Location Input */}
        <div className="flex-[0.7] flex items-center px-5 gap-3 w-full py-4 cursor-pointer hover:bg-gray-50/50 transition-colors rounded-xl group">
          <MapPin className="text-purple-500" size={22} />
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-widest font-black text-gray-400 leading-none mb-1">Location</span>
            <div className="flex items-center justify-between">
              <select
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setCities(stateCityMap[e.target.value] || []);
                  setCity("");
                }}
                className="w-full outline-none text-gray-900 font-bold bg-transparent cursor-pointer appearance-none"
              >
                <option value="">All State</option>
                {/* {indianStates.map((state, i) => (
                  <option key={i} value={state}>{state}</option>
                ))} */}
                {indianStates.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={16} className="text-gray-400 group-hover:text-purple-500 transition-colors" />
            </div>
          </div>
        </div>

        <div className="flex-[0.7] flex items-center px-5 gap-3 w-full py-4 cursor-pointer hover:bg-gray-50/50 transition-colors rounded-xl group">
          <MapPin className="text-purple-500" size={22} />
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-widest font-black text-gray-400 leading-none mb-1">Location</span>
            <div className="flex items-center justify-between">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full outline-none text-gray-900 font-bold bg-transparent cursor-pointer appearance-none"
              >
                <option value="">All City</option>
                {/* {indianStates.map((state, i) => (
                  <option key={i} value={state}>{state}</option>
                ))} */}
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <ChevronDown size={16} className="text-gray-400 group-hover:text-purple-500 transition-colors" />
            </div>
          </div>
        </div>

        {/* Right: Search Action Button */}
        <button
          onClick={handleSearch}
          className="w-full md:w-auto bg-purple-600 text-white font-black px-12 py-4 rounded-[18px] hover:bg-purple-700 transition-all shadow-[0_10px_20px_rgba(147,51,234,0.2)] active:scale-95 hover:-translate-y-0.5">
          Search
        </button>
      </div>

      {/* Optional: Quick suggestion tags below search */}
      <div className="flex items-center gap-3 mt-4 px-2">
        <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Popular:</span>
        {['Guitarist', 'Yoga Tutor', 'Wedding Singer'].map((tag) => (
          <button key={tag} className="text-[13px] font-semibold text-gray-500 hover:text-purple-600 transition-colors">
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
};

export default SearchSection;