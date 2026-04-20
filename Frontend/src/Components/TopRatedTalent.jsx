import React from 'react';
import { Star, ArrowRight, MapPin, CheckCircle, Clock, Calendar, IndianRupee, User, X, Check, BellRing } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from "react";
import Api from "../api/axios"
import { useNavigate } from 'react-router-dom';

const TopRatedTalent = () => {
  const { user } = useAuth();
  const role = user?.role;

  // const clientTalents = [
  //   { id: 1, name: "Sophia Miller", skill: "Vocalist", rating: 5.0, reviews: 124, location: "New York, NY", price: "$80", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400", verified: true },
  //   { id: 2, name: "Marcus Dash", skill: "Hip Hop Dancer", rating: 4.9, reviews: 89, location: "Los Angeles, CA", price: "$65", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400", verified: true },
  //   // ... rest of your talent list
  // ];

  const [bookingRequests, setBookingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [talents, setTalents] = useState([]);

  const navigate = useNavigate();

  console.log("bookingrequrest : ", bookingRequests);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);

      //  always fetch talents
      const talentRes = await Api.get("/talent/all");
      setTalents(talentRes.data.data);

      //  ONLY for talent role
      if (role === "talent") {
        const bookingRes = await Api.get("/booking/talent-bookings");
        setBookingRequests(bookingRes.data.data);
      }

    } catch (error) {
      console.error("API ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [role]);


  if (role === 'talent') {
    return (
      <section className="py-24 px-16 bg-[#FAFBFF]">
        {/* HEADER SECTION */}
        <div className="flex flex-col items-center mb-16 text-center max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-3 bg-purple-50 px-4 py-1.5 rounded-full border border-purple-100">
            <BellRing size={16} className="text-[#6C63FF] animate-pulse" />
            <span className="text-[#6C63FF] font-bold text-xs uppercase tracking-widest">
              {bookingRequests.length} New Requests
            </span>
          </div>
          <h2 className="text-5xl font-black text-[#1F2937] mb-4 tracking-tight">
            Incoming <span className="text-[#6C63FF]">Requests</span>
          </h2>
          <p className="text-gray-500 text-lg font-medium">
            Manage your schedule and accept new opportunities.
          </p>
        </div>

        {/* DYNAMIC CENTERING LIST */}
        <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
          {bookingRequests.map((request) => (
            <div
              key={request._id}
              className="group relative bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col overflow-hidden w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] min-w-[320px] max-w-[400px]"
            >
              {/* TOP STRIP - STATUS */}
              <div className={`h-2 w-full ${request.status === 'rejected' ? 'bg-red-400' : 'bg-[#6C63FF]'}`} />

              <div className="p-8 flex-1 flex flex-col">
                {/* DATE & PRICE HEADER */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-[#6C63FF] font-black text-xl">
                      <Calendar size={20} />
                      {new Date(request.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-sm font-bold mt-1 uppercase">
                      <Clock size={14} />
                      {request.startTime} - {request.endTime}
                    </div>
                  </div>
                  <div className="bg-gray-900 text-white px-4 py-2 rounded-2xl flex items-center gap-1 font-black shrink-0">
                    <IndianRupee size={14} /> {request.totalPrice}
                  </div>
                </div>

                {/* CLIENT INFO */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-100 group-hover:bg-purple-50/50 transition-colors">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Requested By</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white border border-purple-100 flex items-center justify-center text-[#6C63FF] font-bold shrink-0">
                      {request.userId?.fullName?.charAt(0)}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-gray-900 leading-none truncate">{request.userId?.fullName}</h4>
                      <p className="text-xs text-gray-500 mt-1 truncate">{request.userId?.city}, {request.userId?.state}</p>
                    </div>
                  </div>
                </div>

                {/* MESSAGE & LOCATION */}
                <div className="space-y-4 mb-8 flex-1">
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Event details</p>
                    <p className="text-[#1F2937] font-bold line-clamp-2 italic">"{request.message}"</p>
                  </div>
                  <div className="flex items-start gap-2 text-gray-500 text-sm">
                    <MapPin size={16} className="text-red-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{request.eventLocation}</span>
                  </div>
                </div>

                {/* ACTIONS */}
                {/* <div className="flex gap-3 mt-auto">
                  {request.status === 'rejected' ? (
                    <div className="w-full text-center py-4 bg-red-50 text-red-500 font-bold rounded-2xl text-sm border border-red-100">
                      Request Declined
                    </div>
                  ) : (
                    <>
                      <button className="flex-1 flex items-center justify-center gap-2 bg-[#6C63FF] text-white py-4 rounded-2xl font-bold text-sm hover:bg-[#5a52e0] shadow-lg shadow-purple-100 transition-all active:scale-95">
                        <Check size={18} /> Accept
                      </button>
                      <button className="px-5 flex items-center justify-center bg-gray-50 text-gray-400 py-4 rounded-2xl font-bold text-sm hover:bg-red-50 hover:text-red-500 transition-all">
                        <X size={18} />
                      </button>
                    </>
                  )}
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-16 bg-[#FAFBFF]">

      {/* SECTION HEADER */}
      <div className="flex flex-col items-center mb-16 text-center max-w-3xl mx-auto">
        {/* TITLE */}
        <h2 className="text-5xl font-black text-[#1F2937] mb-4 tracking-tight">
          Top Rated <span className="text-[#6C63FF]">Talent</span>
        </h2>

        {/* <DESCRIPTION></DESCRIPTION> */}
        <p className="text-gray-500 text-lg font-medium leading-relaxed">
          Vetted professionals community-rated for outstanding performance and reliability.
        </p>

        {/* OPTIONAL: DECORATIVE LINE (Adds a professional touch) */}
        <div className="w-120 h-1.5 bg-[#6C63FF] mt-6 rounded-full opacity-20"></div>

      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {talents.map((person) => (
          <div
            key={person._id}
            className="group bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            {/* IMAGE SECTION */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={person.profilePic}
                alt={person.profilePic}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Top Overlay Actions */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center shadow-sm">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 mr-1" />
                  <span className="text-xs font-bold text-gray-900">{person?.talentRating || 0}</span>
                  {/* <span className="text-[10px] text-gray-400 ml-1">({person.reviews})</span> */}
                </div>
                {/* <button className="p-2.5 bg-white/90 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart size={18} fill="currentColor" className="text-transparent hover:text-red-500" />
                </button> */}
              </div>

              {/* Price Tag Overlay */}
              <div className="absolute bottom-4 right-4 bg-[#1F2937]/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-sm font-bold">
                {person.hourlyRate}<span className="text-[10px] text-gray-400 font-normal">/hr</span>
              </div>
            </div>

            {/* CARD CONTENT */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xl font-extrabold text-[#1F2937] flex items-center gap-1.5">
                  {person.userId?.fullName}
                  {person.verified && <CheckCircle size={16} className="text-blue-500 fill-blue-50" />}
                </h3>
              </div>

              <p className="text-[#6C63FF] font-bold text-sm mb-4">{person.primarySkill}</p>

              <div className="flex items-center text-gray-400 text-sm mb-6">
                <MapPin size={14} className="mr-1" />
                {person.userId?.state} , {person.userId?.city}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/talent/${person._id}`)}
                  className="flex-1 bg-[#6C63FF] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#5a52e0] shadow-lg shadow-purple-100 transition-all active:scale-95">
                  Book Now
                </button>
                <button
                  onClick={() => navigate(`/talent/${person._id}`)}
                  className="group p-3 border border-gray-100 rounded-2xl hover:border-[#6C63FF]/30 hover:bg-white transition-all duration-300 shadow-sm">
                  <ArrowRight
                    size={20}
                    className="text-gray-900 transition-all duration-300 group-hover:text-[#6C63FF] group-hover:scale-110"
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopRatedTalent;