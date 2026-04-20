import React, { useEffect, useState } from 'react';
import {
  Star, MapPin, CheckCircle, Calendar, Clock,
  MessageSquare, Phone, Play, Image as ImageIcon,
  ChevronRight, Award, ShieldCheck, Share2, Heart,
  Globe, Youtube, Video, Instagram // Added Instagram icon
} from 'lucide-react';
import { useNavigate, useParams } from "react-router-dom";
import Api from '../api/axios';
import { toast } from 'react-toastify';

const TalentProfilePage = () => {
  const [talent, setTalent] = useState(null);
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [message, setMessage] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const [eventLocation, setEventLocation] = useState("");

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchTalent = async () => {
      try {
        const res = await Api.get(`/talent/${id}`);
        setTalent(res.data.data);

        if (!sessionStorage.getItem(`viewed_${id}`)) {
          await Api.put(`/talent/view/${id}`);
          sessionStorage.setItem(`viewed_${id}`, true);
        }

      } catch (error) {
        console.error(error);
      }
    };
    fetchTalent();
  }, [id]);

  useEffect(() => {
    if (startTime && endTime && talent?.hourlyRate) {
      const start = new Date(`2026-01-01T${startTime}`);
      let end = new Date(`2026-01-01T${endTime}`);

      // handle overnight case
      if (end < start) {
        end.setDate(end.getDate() + 1);
      }

      const hours = (end - start) / (1000 * 60 * 60);
      const price = hours * talent.hourlyRate;

      setTotalPrice(Math.floor(price));
    } else {
      setTotalPrice(0);
    }
  }, [startTime, endTime, talent]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await Api.get(`/review/${id}`);
        setReviews(res.data.data);
      } catch (error) {
        console.error("Review fetch error:", error);
      }
    };

    fetchReviews();
  }, [id]);

  // console.log("in the talent profile : ",talent)

  const handleBooking = async () => {
    try {
      if (!date || !startTime || !endTime || !eventLocation) {
        toast.error("Please fill in all fields, including the event location");
        return;
      }

      const res = await Api.post("/booking", {
        talentId: talent._id,
        date,
        startTime, // Changed from timeSlot
        endTime,   // Changed from timeSlot
        totalPrice, // Good practice to send the calculated price
        message,
        eventLocation
      });
      toast.success("Booking Confirmed.");

      // reset form
      setDate("");
      setStartTime("");
      setEndTime("");
      setMessage("");

      navigate("/my-booking")

    } catch (error) {
      console.error(error);
      alert("Booking Failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* --- 1. PROFILE HERO SECTION --- */}
      <section className="relative pt-32 pb-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="w-44 h-44 rounded-[3rem] overflow-hidden ring-4 ring-purple-50 shadow-2xl">
              <img
                src={talent?.profilePic || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop"}
                className="w-full h-full object-cover"
                alt="Profile"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 border-4 border-white w-8 h-8 rounded-full shadow-sm"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-2">
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">{talent?.userId?.fullName}</h1>
              <ShieldCheck className="text-blue-500" size={24} />
              <span className="bg-green-100 text-green-700 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                {talent?.availability}
              </span>
              <span className="bg-purple-100 text-purple-700 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Globe size={12} /> Travel: {talent?.travel}
              </span>
            </div>

            <p className="text-purple-600 font-bold text-lg mb-4">{talent?.primarySkill}</p>

            <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-gray-500 font-bold text-sm">
              <div className="flex items-center gap-1.5">
                <Star size={18} className="text-yellow-500 fill-yellow-500" />
                <span className="text-gray-900">{talent?.talentRating || 0}</span>
                {/* <span className="text-gray-400 font-medium">(124 Reviews)</span> */}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={18} className="text-purple-500" />
                <span>{talent?.userId?.city}, {talent?.userId?.state}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award size={18} className="text-blue-500" />
                <span>{talent?.expLevel} Level</span>
              </div>
            </div>
          </div>

          {/* <div className="flex gap-3">
            <button className="p-4 rounded-2xl bg-gray-100 text-gray-600 hover:bg-pink-50 hover:text-pink-500 transition-all">
              <Heart size={20} />
            </button>
            <button className="p-4 rounded-2xl bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-500 transition-all">
              <Share2 size={20} />
            </button>
          </div> */}
        </div>
      </section>

      {/* --- 2. MAIN CONTENT & SIDEBAR GRID --- */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col lg:flex-row gap-10">

        <div className="flex-1 space-y-10">
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-4">About {talent?.userId?.fullName?.split(' ')[0]}</h3>
            <p className="text-gray-600 leading-relaxed font-medium">
              {talent?.summary}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              {['Bollywood', 'Classical', 'Sufi', 'Pop', 'Hindi/English'].map((genre) => (
                <div key={genre} className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-purple-50 text-purple-700 font-bold text-sm">
                  <CheckCircle size={14} /> {genre}
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio & Media Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-black text-gray-900">Portfolio & Media</h3>
              <div className="flex gap-6">
                {talent?.youtubeLink && (
                  <a href={talent.youtubeLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-red-600 font-bold text-sm hover:underline">
                    <Youtube size={20} /> YouTube
                  </a>
                )}
                {/* Dynamic Instagram Link - Assuming field exists in your data or default */}
                <a href={talent?.instagramLink || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-pink-600 font-bold text-sm hover:underline">
                  <Instagram size={20} /> Instagram
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Demo Video - Modified to open in other tab */}
              {talent?.demoVideo && (
                <div className="space-y-3">
                  <p className="text-sm font-black text-gray-400 uppercase ml-2 flex items-center gap-2">
                    <Video size={16} className="text-purple-500" /> Performance Demo
                  </p>
                  <a
                    href={talent.demoVideo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block relative aspect-video bg-black rounded-[2rem] overflow-hidden shadow-lg border-4 border-white"
                  >
                    {/* We use a video element here but it acts as a preview link */}
                    <video
                      src={talent.demoVideo}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      muted
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all">
                      <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play size={24} className="fill-purple-600 text-purple-600 ml-1" />
                      </div>
                    </div>
                  </a>
                  <p className="text-[10px] text-center text-gray-400 font-bold italic">Click to watch full screen in new tab</p>
                </div>
              )}

              {/* YouTube Preview - Modified to open in other tab */}
              {talent?.youtubeLink && (
                <div className="space-y-3">
                  <p className="text-sm font-black text-gray-400 uppercase ml-2 flex items-center gap-2">
                    <Youtube size={16} className="text-red-500" /> Featured YouTube Work
                  </p>
                  <a
                    href={talent.youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-video bg-gray-900 rounded-[2rem] overflow-hidden flex items-center justify-center border-4 border-white shadow-lg"
                  >
                    <img
                      src={`https://img.youtube.com/vi/talent?.youtubeLink?.includes("v=")
                          ? talent.youtubeLink.split("v=")[1]
                          : ""/hqdefault.jpg`}
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                      alt="Youtube Thumbnail"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play size={24} className="fill-white text-white ml-1" />
                      </div>
                    </div>
                  </a>
                  <p className="text-[10px] text-center text-gray-400 font-bold italic">Click to watch on YouTube</p>
                </div>
              )}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-8">Recent Reviews</h3>
            <div className="space-y-8">
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-50 pb-8 last:border-0">

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                          {review.userId?.fullName?.charAt(0) || "U"}
                        </div>

                        <div>
                          <p className="font-black text-gray-900 text-sm">
                            {review.userId?.fullName || "User"}
                          </p>

                          <p className="text-gray-400 text-xs font-bold">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* ⭐ Dynamic Stars */}
                      <div className="flex gap-0.5 text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < review.rating ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-gray-600 font-medium text-sm leading-relaxed">
                      "{review.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400 text-sm">No reviews yet</p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Booking Sidebar */}
        {/* RIGHT COLUMN: Sticky Booking Sidebar */}
        <aside className="w-full lg:w-[400px]">
          <div className="sticky top-32 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-[0_20px_50px_rgba(147,51,234,0.06)]">

              {/* Price Display Section */}
              <div className="flex justify-between items-end mb-8">
                <div>
                  <span className="text-gray-400 font-bold text-xs uppercase tracking-widest">
                    {totalPrice > 0 ? "Total Estimated Price" : "Rate Starts from"}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <h2 className="text-3xl font-black text-gray-900">
                      ₹{totalPrice > 0 ? totalPrice : talent?.hourlyRate}
                    </h2>
                    <span className="text-gray-500 font-bold">
                      {totalPrice > 0 ? `/ ${((endTime && startTime) ? (new Date(`2026-01-01T${endTime}`) - new Date(`2026-01-01T${startTime}`) < 0 ? (new Date(`2026-01-01T${endTime}`) - new Date(`2026-01-01T${startTime}`) + 86400000) : (new Date(`2026-01-01T${endTime}`) - new Date(`2026-01-01T${startTime}`))) / 3600000 : 0).toFixed(1)} hrs` : "/hr"}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-purple-600 font-black text-xs px-3 py-1 bg-purple-50 rounded-lg">Verified Price</span>
                </div>
              </div>

              <div className="space-y-4">
                {/* 1. Date Input (Full Width) */}
                <div className="relative">
                  <label className="text-[11px] font-black text-gray-400 uppercase ml-2 mb-1 block">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600" size={18} />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none font-bold text-gray-900 text-sm outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                    />
                  </div>
                </div>

                {/* 2. Start & End Time (Grid - Two Columns) */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <label className="text-[11px] font-black text-gray-400 uppercase ml-2 mb-1 block">Start Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600" size={18} />
                      <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full pl-11 pr-2 py-4 bg-gray-50 rounded-2xl border-none font-bold text-gray-900 text-xs outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-[11px] font-black text-gray-400 uppercase ml-2 mb-1 block">End Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600" size={18} />
                      <input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full pl-11 pr-2 py-4 bg-gray-50 rounded-2xl border-none font-bold text-gray-900 text-xs outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Event Venue / Address (Moved OUTSIDE the grid to be FULL WIDTH) */}
                <div className="relative w-full">
                  <label className="text-[11px] font-black text-gray-400 uppercase ml-2 mb-1 block tracking-wide">
                    Event Venue / Address
                  </label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-600 transition-transform group-focus-within:scale-110" size={18} />
                    <input
                      type="text"
                      placeholder="e.g. Grand Hyatt, Prahlad Nagar"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent font-bold text-gray-900 text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:bg-white focus:border-purple-200 transition-all shadow-sm"
                    />
                  </div>
                </div>

                {/* 4. Message Textarea */}
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Tell about your event...`}
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none font-bold text-gray-900 text-sm outline-none focus:ring-2 focus:ring-purple-100 min-h-[100px] resize-none"
                />
              </div>

              <button
                onClick={handleBooking}
                className="w-full mt-8 flex items-center justify-center gap-3 bg-purple-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-purple-100 hover:bg-purple-700 transition-all active:scale-95 group">
                Reserve Booking
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-center text-gray-400 text-[11px] mt-4 font-bold">You won't be charged yet</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TalentProfilePage;