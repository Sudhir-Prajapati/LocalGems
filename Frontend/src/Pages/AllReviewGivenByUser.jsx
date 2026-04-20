import React, { useEffect, useState } from 'react';
import { Star, Calendar, User, Quote, ArrowRight, Music, Clock, MapPin, X, DollarSign } from 'lucide-react';
import Api from "../api/axios"

const AllReviewGivenByUser = () => {
  const [selectedReview, setSelectedReview] = useState(null);

  // --- STATIC DATA (Reflecting your Mongoose Models) ---
  // const myReviews = [
  //   {
  //     _id: "REV1",
  //     rating: 5,
  //     comment: "Absolutely amazing performance! The vocals were crystal clear and the energy was perfect for our home event. Highly recommended for family gatherings.",
  //     createdAt: "2026-04-18",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
  //       primarySkill: "Singer / Vocalist",
  //       userId: { fullName: "Sudhir Prajapati" }
  //     },
  //     bookingId: {
  //       date: "2026-04-15",
  //       eventLocation: "Ahmedabad, Gujarat",
  //       startTime: "19:00",
  //       endTime: "21:00",
  //       totalPrice: 5000,
  //       message: "Looking for soulful Bollywood hits."
  //     }
  //   },
  //   {
  //     _id: "REV2",
  //     rating: 4,
  //     comment: "Very professional and arrived on time. The acoustic set was beautiful, though I wish the sound system was a bit louder.",
  //     createdAt: "2026-03-10",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  //       primarySkill: "Guitarist",
  //       userId: { fullName: "Anjali Sharma" }
  //     },
  //     bookingId: {
  //       date: "2026-03-05",
  //       eventLocation: "Surat, Gujarat",
  //       startTime: "18:30",
  //       endTime: "20:00",
  //       totalPrice: 3500,
  //       message: "Engagement party background music."
  //     }
  //   },
  //   {
  //     _id: "REV2",
  //     rating: 4,
  //     comment: "Very professional and arrived on time. The acoustic set was beautiful, though I wish the sound system was a bit louder.",
  //     createdAt: "2026-03-10",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  //       primarySkill: "Guitarist",
  //       userId: { fullName: "Anjali Sharma" }
  //     },
  //     bookingId: {
  //       date: "2026-03-05",
  //       eventLocation: "Surat, Gujarat",
  //       startTime: "18:30",
  //       endTime: "20:00",
  //       totalPrice: 3500,
  //       message: "Engagement party background music."
  //     }
  //   },
  //   {
  //     _id: "REV2",
  //     rating: 4,
  //     comment: "Very professional and arrived on time. The acoustic set was beautiful, though I wish the sound system was a bit louder.",
  //     createdAt: "2026-03-10",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  //       primarySkill: "Guitarist",
  //       userId: { fullName: "Anjali Sharma" }
  //     },
  //     bookingId: {
  //       date: "2026-03-05",
  //       eventLocation: "Surat, Gujarat",
  //       startTime: "18:30",
  //       endTime: "20:00",
  //       totalPrice: 3500,
  //       message: "Engagement party background music."
  //     }
  //   },
  //   {
  //     _id: "REV2",
  //     rating: 4,
  //     comment: "Very professional and arrived on time. The acoustic set was beautiful, though I wish the sound system was a bit louder.",
  //     createdAt: "2026-03-10",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  //       primarySkill: "Guitarist",
  //       userId: { fullName: "Anjali Sharma" }
  //     },
  //     bookingId: {
  //       date: "2026-03-05",
  //       eventLocation: "Surat, Gujarat",
  //       startTime: "18:30",
  //       endTime: "20:00",
  //       totalPrice: 3500,
  //       message: "Engagement party background music."
  //     }
  //   },
  //   {
  //     _id: "REV2",
  //     rating: 4,
  //     comment: "Very professional and arrived on time. The acoustic set was beautiful, though I wish the sound system was a bit louder.",
  //     createdAt: "2026-03-10",
  //     talentId: {
  //       profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  //       primarySkill: "Guitarist",
  //       userId: { fullName: "Anjali Sharma" }
  //     },
  //     bookingId: {
  //       date: "2026-03-05",
  //       eventLocation: "Surat, Gujarat",
  //       startTime: "18:30",
  //       endTime: "20:00",
  //       totalPrice: 3500,
  //       message: "Engagement party background music."
  //     }
  //   }
  // ];
  const [myReviews, setMyReviews] = useState([]);

  useEffect(() => {
  const fetchReviews = async () => {
    try {
      const res = await Api.get("/review/my-reviews");
      setMyReviews(res?.data?.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  fetchReviews();
}, []);

  return (
    <div className="min-h-screen bg-[#F8F9FF] pt-28 pb-20 px-6 relative overflow-hidden font-sans">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-200/30 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-pink-200/30 rounded-full blur-[100px] -z-10 animate-pulse" />

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[2px] w-12 bg-purple-600 rounded-full"></span>
            <p className="text-purple-600 font-black text-xs uppercase tracking-[0.4em]">Feedback History</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 italic tracking-tighter uppercase leading-none">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600">Experience</span>
          </h1>
        </header>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {myReviews.map((review) => (
            <div 
              key={review._id} 
              className="group bg-white/70 backdrop-blur-md rounded-[3rem] p-1 border border-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgba(124,58,237,0.1)] transition-all duration-500 overflow-hidden relative"
            >
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500 ring-4 ring-white">
                      <img src={review.talentId?.profilePic} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-black text-gray-900 text-xl tracking-tight leading-none mb-1">{review.talentId.userId.fullName}</h3>
                      <p className="text-purple-600 font-bold text-[10px] uppercase tracking-widest">{review.talentId.primarySkill}</p>
                    </div>
                  </div>
                  <div className="flex bg-yellow-400 text-white px-3 py-1 rounded-full items-center gap-1 shadow-lg shadow-yellow-100">
                    <Star size={12} fill="white" />
                    <span className="font-black text-xs">{review.rating}.0</span>
                  </div>
                </div>

                <div className="relative mb-8 min-h-[80px]">
                  <Quote className="absolute -top-2 -left-2 text-purple-50" size={50} />
                  <p className="text-gray-500 font-medium leading-relaxed italic relative z-10 pl-4 border-l-2 border-purple-100 line-clamp-3">
                    {review.comment}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-gray-300 uppercase">Booking Date</span>
                      <span className="text-xs font-black text-gray-700">{review.bookingId.date}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-gray-300 uppercase">Location</span>
                      <span className="text-xs font-black text-gray-700">{review.bookingId.eventLocation}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedReview(review)}
                    className="w-14 h-14 bg-gray-900 text-white rounded-2xl flex items-center justify-center hover:bg-purple-600 hover:scale-110 transition-all duration-300 group shadow-xl shadow-gray-200"
                  >
                    <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              
              {/* Bottom Gradient Border Effect */}
              <div className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* --- REVIEW DETAILS MODAL --- */}
      {selectedReview && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-xl animate-in fade-in duration-300"
            onClick={() => setSelectedReview(null)}
          />
          
          {/* Modal Content */}
          <div className="bg-white w-full max-w-2xl rounded-[3.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300 border border-white">
            {/* Header / Banner */}
            <div className="h-32 bg-gradient-to-r from-purple-600 to-pink-500 relative">
               <button 
                onClick={() => setSelectedReview(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-purple-600 transition-all"
               >
                <X size={20} />
               </button>
            </div>

            <div className="px-8 md:px-12 pb-12 -mt-12">
              <div className="flex flex-col md:flex-row md:items-end gap-6 mb-10">
                <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-xl relative z-20">
                  <img src={selectedReview.talentId.profilePic} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="mb-2">
                  <h2 className="text-3xl font-black text-gray-900 italic uppercase leading-none">{selectedReview.talentId.userId.fullName}</h2>
                  <p className="text-purple-600 font-bold uppercase tracking-widest text-xs mt-1">{selectedReview.talentId.primarySkill}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Side: Booking Details */}
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Booking Summary</h4>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><Calendar size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-300 uppercase leading-none mb-1">Event Date</p>
                      <p className="text-sm font-black text-gray-700">{selectedReview.bookingId.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><Clock size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-300 uppercase leading-none mb-1">Time Slot</p>
                      <p className="text-sm font-black text-gray-700">{selectedReview.bookingId.startTime} - {selectedReview.bookingId.endTime}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><MapPin size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-300 uppercase leading-none mb-1">Venue</p>
                      <p className="text-sm font-black text-gray-700">{selectedReview.bookingId.eventLocation}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600"><DollarSign size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-300 uppercase leading-none mb-1">Payment</p>
                      <p className="text-sm font-black text-green-600">₹{selectedReview.bookingId.totalPrice}</p>
                    </div>
                  </div>
                </div>

                {/* Right Side: Your Feedback */}
                <div className="bg-purple-50/50 rounded-[2.5rem] p-8 border border-purple-100">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Your Review</h4>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < selectedReview.rating ? "#facc15" : "none"} className={i < selectedReview.rating ? "text-yellow-400" : "text-purple-200"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-purple-900 font-bold text-sm leading-relaxed italic">
                    "{selectedReview.comment}"
                  </p>
                  <p className="mt-6 text-[10px] font-black text-purple-300 uppercase">Review Posted on {selectedReview.createdAt}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllReviewGivenByUser;