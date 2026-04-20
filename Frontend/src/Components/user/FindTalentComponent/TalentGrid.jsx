import React, { useEffect, useState } from 'react';
import { Star, MapPin, ChevronRight, Heart, Sparkles, ArrowUpDown } from 'lucide-react';
import Api from '../../../api/axios';
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const TalentGrid = () => {
  // 1. Move data to state so we can re-order it
  // const [talents, setTalents] = useState([
  //   {
  //     id: 1,
  //     name: "Rahul Sharma",
  //     skill: "Professional Singer",
  //     rating: 4.5,
  //     location: "Ahmedabad, GJ",
  //     price: 1500, // Changed to number for sorting
  //     experience: 5, // Added for sorting
  //     image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop"
  //   },
  //   {
  //     id: 2,
  //     name: "Sneha Patel",
  //     skill: "Classical Dancer",
  //     rating: 4.8,
  //     location: "Satellite, Ahmedabad",
  //     price: 2200,
  //     experience: 8,
  //     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop"
  //   },
  //   {
  //     id: 3,
  //     name: "Amit Verma",
  //     skill: "Lead Guitarist",
  //     rating: 4.2,
  //     location: "Prahlad Nagar",
  //     price: 1800,
  //     experience: 3,
  //     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop"
  //   },
  //   {
  //     id: 1,
  //     name: "Rahul Sharma",
  //     skill: "Professional Singer",
  //     rating: 4.5,
  //     location: "Ahmedabad, GJ",
  //     price: 1500, // Changed to number for sorting
  //     experience: 5, // Added for sorting
  //     image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop"
  //   },
  //   {
  //     id: 2,
  //     name: "Sneha Patel",
  //     skill: "Classical Dancer",
  //     rating: 4.8,
  //     location: "Satellite, Ahmedabad",
  //     price: 2200,
  //     experience: 8,
  //     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500&auto=format&fit=crop"
  //   },
  //   {
  //     id: 3,
  //     name: "Amit Verma",
  //     skill: "Lead Guitarist",
  //     rating: 4.2,
  //     location: "Prahlad Nagar",
  //     price: 1800,
  //     experience: 3,
  //     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop"
  //   }
  // ]);

  const locationHook = useLocation();
  const queryParams = new URLSearchParams(locationHook.search);

  const skill = queryParams.get("skill");
  const state = queryParams.get("state");
  const city = queryParams.get("city");

  const price = queryParams.get("price");
  const experience = queryParams.get("experience");

  const navigate = useNavigate();
  const [talents, setTalents] = useState([]);


  useEffect(() => {
    const fetchTalents = async () => {
      try {
        const params = new URLSearchParams(locationHook.search);

        const skill = params.get("skill")
          ? decodeURIComponent(params.get("skill"))
          : "";

        const state = params.get("state") || "";
        const city = params.get("city") || "";
        const price = params.get("price") || "";
        const experience = params.get("experience") || "";

        console.log("FILTERS:", { skill, state, city });

        const res = await Api.get(
          `/talent/all?${new URLSearchParams({
            ...(skill && { skill }),
            ...(state && { state }),
            ...(city && { city }),
            ...(price && { price }),
            ...(experience && { experience })
          })}`
        );

        setTalents(res.data.data);

      } catch (error) {
        console.error("Error fetching talents:", error);
      }
    };

    fetchTalents();
  }, [locationHook.search]);

  // console.log("talents is : ", talents);

  // Sorting Functionality
  const handleSort = (criteria) => {
    const sortedData = [...talents].sort((a, b) => {
      if (criteria === 'rating') return b.rating - a.rating;
      if (criteria === 'price') return a.price - b.price; // Low to High
      if (criteria === 'experience') return b.experience - a.experience;
      return 0;
    });
    setTalents(sortedData);
  };

  return (
    <div className="flex-1">
      {/* 🔹 5. SORTING SECTION (TOP RIGHT) */}
      <div className="flex justify-between items-center mb-8 px-2">
        <h2 className="text-gray-400 font-bold text-[14px] uppercase tracking-widest">
          Available Talent <span className="text-gray-900 ml-1">({talents.length})</span>
        </h2>

        <div className="flex items-center gap-3">
          <ArrowUpDown size={16} className="text-purple-600" />
          <select
            onChange={(e) => handleSort(e.target.value)}
            className="bg-white border border-gray-100 rounded-xl px-4 py-2 text-[13px] font-bold text-gray-700 outline-none focus:ring-2 focus:ring-purple-100 cursor-pointer transition-all hover:border-purple-200"
          >
            <option value="">Sort by: Featured</option>
            {/* <option value="rating">Sort by Rating</option> */}
            <option value="price">Sort by Price</option>
            <option value="experience">Sort by Experience</option>
          </select>
        </div>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {talents.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20">
            <img
              src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
              alt="No Data"
              className="w-32 h-32 opacity-70 mb-6"
            />
            <h3 className="text-xl font-bold text-gray-700">
              No Talent Found
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Try changing skill or location filters
            </p>
          </div>
        ) : (
          talents.map((talent) => (
            <div
              key={talent._id}
              className="group bg-white rounded-[2.5rem] p-4 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(147,51,234,0.08)] transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-64 w-full rounded-[2rem] overflow-hidden mb-5">
                <img
                  src={talent.profilePic}
                  alt={talent.userId?.fullName || "Unknown Talent"}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-black text-gray-900 text-[13px]">{talent?.talentRating || 0}</span>
                </div>

                {/* <button className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-pink-500 transition-all duration-300">
                <Heart size={18} />
              </button> */}

                <div className="absolute bottom-4 right-4 bg-gray-900/80 backdrop-blur-md text-white px-4 py-2 rounded-2xl font-bold text-[13px]">
                  ₹{talent.hourlyRate}/hr
                </div>
              </div>

              {/* Content Section */}
              <div className="px-2 pb-2">
                <p className="text-purple-600 font-bold text-[10px] uppercase tracking-[0.25em] mb-1">
                  {talent.primarySkill}
                </p>
                <h4 className="text-xl font-black text-gray-900 tracking-tight group-hover:text-purple-600 transition-colors">
                  {talent.userId?.fullName}
                </h4>
                <div className="flex items-center gap-1.5 text-gray-400 mt-2 font-bold text-[13px]">
                  <MapPin size={14} className="text-purple-400" />
                  <span>{talent.userId?.state || "N/A"} , {talent.userId?.city} </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6">
                  <button onClick={() => navigate(`/talent/${talent._id}`)}
                    className="py-3.5 rounded-2xl bg-gray-50 text-gray-700 font-bold text-[13px] hover:bg-gray-100 transition-all active:scale-95">
                    Profile
                  </button>
                  <button onClick={() => navigate(`/talent/${talent._id}`)}
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-purple-600 text-white font-black text-[13px] shadow-lg shadow-purple-100 hover:bg-purple-700 transition-all active:scale-95">
                    Book
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )))}
      </div>

      {/* --- REFINED LOAD MORE SECTION --- */}
      <div className="mt-20 flex flex-col items-center">
        <div className="mb-8 flex flex-col items-center gap-3">
          <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
            Showing <span className="text-gray-900">{talents.length}</span> of <span className="text-gray-900">24</span> Gems
          </span>
          <div className="w-64 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-1/8 h-full bg-purple-600 rounded-full transition-all duration-500"></div>
          </div>
        </div>

        <button className="group relative flex items-center gap-3 px-10 py-4 bg-gray-900 rounded-[20px] overflow-hidden transition-all hover:bg-purple-600 active:scale-95 shadow-xl shadow-gray-200">
          <Sparkles size={18} className="text-purple-400 group-hover:text-white transition-colors" />
          <span className="text-white font-bold text-[15px]">Discover More Talent</span>
        </button>
      </div>
    </div>
  );
};

export default TalentGrid;