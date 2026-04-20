import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form'; // Import useForm and Controller
import {
  Calendar, Clock, MapPin, MessageSquare, Star,
  XCircle, Inbox, ArrowRight, X, Send
} from 'lucide-react';
import Api from '../../../api/axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// --- REVIEW MODAL COMPONENT ---
const ReviewModal = ({ booking, onClose, onSubmit }) => {
  // Initialize useForm
  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      rating: 0,
      comment: ""
    }
  });

  const [hover, setHover] = useState(0);
  const rating = watch("rating"); // Watch rating for UI updates

  const handleStarClick = (e, starValue) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const value = x < rect.width / 2 ? starValue - 0.5 : starValue;
    setValue("rating", value, { shouldValidate: true });
  };

  // The submit handler for useForm
  const onFormSubmit = (data) => {
    const finalData = {
      bookingId: booking._id,
      talentId: booking.talentId?._id,
      ...data,
      submittedAt: new Date().toISOString()
    };
    onSubmit(finalData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X size={20} className="text-gray-400" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-yellow-50 rounded-2xl mx-auto flex items-center justify-center mb-4">
            <Star size={32} className="text-yellow-500" fill="currentColor" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight italic">Rate Experience</h2>
          <p className="text-gray-500 font-bold text-xs">Booking with {booking.talentId?.userId?.fullName}</p>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          {/* STAR RATING USING CONTROLLER */}
          <div className="space-y-2">
            <Controller
              name="rating"
              control={control}
              rules={{ min: 0.5 }}
              render={() => (
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFull = (hover || rating) >= star;
                    const isHalf = (hover || rating) === star - 0.5;

                    return (
                      <div
                        key={star}
                        className="relative cursor-pointer transition-transform active:scale-90"
                        onClick={(e) => handleStarClick(e, star)}
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                      >
                        <Star
                          size={36}
                          className={`transition-colors ${isFull || isHalf ? "text-yellow-400" : "text-gray-200"}`}
                          fill={isFull ? "currentColor" : "none"}
                        />
                        {isHalf && (
                          <div className="absolute inset-0 overflow-hidden w-1/2 pointer-events-none">
                            <Star size={36} className="text-yellow-400" fill="currentColor" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            />
            {errors.rating && <p className="text-center text-red-500 text-[10px] font-bold uppercase">Please select a rating</p>}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Your Review</label>
            <textarea
              {...register("comment", { required: true, minLength: 5 })}
              rows="3"
              placeholder="How was the performance? Share your thoughts..."
              className={`w-full p-5 bg-gray-50 border-2 rounded-3xl outline-none transition-all font-bold text-sm resize-none ${errors.comment ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-purple-600 focus:bg-white'
                }`}
            />
            {errors.comment && <p className="text-red-500 text-[10px] font-bold uppercase ml-2">Please write a short review</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-purple-600 transition-all shadow-xl active:scale-95"
          >
            Submit Review <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

const MyBookingsPage = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [reviewData, setReviewData] = useState(null);

  const navigation = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await Api.get("/booking/my-bookings");
        setBookings(res?.data?.data || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, []);

  const tabs = ['pending', 'confirmed', 'rejected', 'completed'];

  const filteredBookings = bookings.filter(
    (b) => b.status?.toLowerCase() === activeTab.toLowerCase()
  );

  const handleReviewSubmit = async (data) => {
    try {
      await Api.post("/review", data);

      // update UI
      setBookings(prev =>
        prev.map(b =>
          b._id === data.bookingId ? { ...b, isReviewed: true } : b
        )
      );

      // close modal
      setShowModal(false);

      toast.success("Review submitted successfully ✅");

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong ❌");
    }
  };

  const handleCancel = async (id) => {
    try {
      await Api.put(`/booking/cancel/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pt-32 pb-20 px-4 md:px-8 lg:px-12">
      {showModal && (
        <ReviewModal
          booking={selectedBooking}
          onClose={() => setShowModal(false)}
          onSubmit={handleReviewSubmit}
        />
      )}

      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2 italic">My Bookings</h1>
          <p className="text-gray-500 font-bold text-sm">Manage your talent bookings and track event status</p>
        </header>

        {/* Tabs and Booking List remain the same visually */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${activeTab === tab
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-100 scale-105'
                  : 'bg-white text-gray-500 hover:text-purple-600 border border-gray-100'
                }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <div key={booking._id} className="group bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(147,51,234,0.06)] transition-all duration-500 flex flex-col lg:flex-row lg:items-center gap-8">
                {/* Talent Info Column */}
                <div className="flex items-center gap-5 lg:w-1/3">
                  <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden ring-4 ring-gray-50 flex-shrink-0">
                    <img src={booking.talentId?.profilePic || "https://via.placeholder.com/150"} alt="profile" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-purple-600 font-bold text-[10px] uppercase tracking-widest mb-1">{booking.talentId?.primarySkill}</p>
                    <h3 className="text-xl font-black text-gray-900 leading-tight">{booking.talentId?.userId?.fullName}</h3>
                    <p className="text-purple-600 font-bold">₹{booking.totalPrice}</p>
                  </div>
                </div>

                {/* Logistics Column */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 lg:px-8 lg:border-x border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600"><Calendar size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</p>
                      <p className="text-sm font-black text-gray-800">{booking.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><Clock size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Time</p>
                      <p className="text-sm font-black text-gray-800">{booking.startTime} - {booking.endTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600"><MapPin size={18} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</p>
                      <p className="text-sm font-black text-gray-800 truncate max-w-[120px]">{booking.talentId?.userId?.city}</p>
                    </div>
                  </div>
                </div>

                {/* Action Column */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 lg:w-48">
                  <StatusBadge status={booking.status?.toLowerCase()} />
                  <div className="flex items-center gap-2">
                    {booking.status?.toLowerCase() === 'pending' && (
                      <button onClick={() => handleCancel(booking._id)} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs hover:bg-red-100 transition-colors">
                        <XCircle size={14} /> Cancel
                      </button>
                    )}
                    {booking.status?.toLowerCase() === 'completed' && !booking.isReviewed && (
                      <button
                        onClick={() => { setSelectedBooking(booking); setShowModal(true); }}
                        className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-yellow-400 text-white font-black text-xs hover:bg-yellow-500 shadow-lg shadow-yellow-100 transition-all active:scale-95"
                      >
                        <Star size={14} fill="currentColor" /> REVIEW
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-[3rem] py-20 px-6 border border-dashed border-gray-200 flex flex-col items-center text-center">
              <Inbox size={48} className="text-purple-200 mb-6" />
              <h3 className="text-2xl font-black text-gray-900 mb-2 italic">No {activeTab} Bookings</h3>
              <button onClick={() => navigation("/find-talent")} className="mt-8 flex items-center gap-3 px-10 py-4 bg-purple-600 text-white font-black rounded-2xl hover:bg-purple-700 shadow-xl transition-all">
                Explore Talent <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
    confirmed: "bg-green-100 text-green-700 border-green-200",
    completed: "bg-blue-100 text-blue-700 border-blue-200",
    rejected: "bg-red-100 text-red-700 border-red-200",
  };
  return (
    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
      {status || 'N/A'}
    </span>
  );
};

export default MyBookingsPage;