import React, { useEffect, useState } from 'react';
import {
  Plus, Calendar, Eye, Check, X,
  TrendingUp, Star, Zap, ShoppingBag,
  Clock, CheckCircle2, IndianRupee,
  MapPin, ArrowUpRight, ChevronRight,
  Search, Sparkles, Flame
} from 'lucide-react';
import Api from "../../api/axios";
import { useNavigate } from 'react-router-dom';

const TalentDashboard = () => {
  // 1. Added "isToday" flag for logic
  // const [bookings] = useState([
  //   { id: 1, name: "Rahul Sharma", date: "30 Mar", isToday: true, time: "6 PM", location: "Ahmedabad", budget: "5,000", status: "Pending", type: "Wedding Event" },
  //   { id: 2, name: "Priya Patel", date: "28 Oct", time: "8 PM", location: "Mumbai", budget: "12,000", status: "Accepted", type: "Corporate" }
  // ]);

  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [profile, setProfile] = useState(null);

  const navigate = useNavigate();

  console.log("profile : ", profile)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookingRes = await Api.get("/booking/talent-bookings");
        setBookings(bookingRes.data.data);
      } catch (err) {
        console.error("Booking error:", err);
      }

      try {
        const statsRes = await Api.get("/booking/stats");
        setStats(statsRes.data.data);
      } catch (err) {
        console.error("Stats error:", err);
      }

      try {
        const profileRes = await Api.get("/talent/me");
        setProfile(profileRes.data.data);
      } catch (err) {
        console.error("Profile error:", err);
      }
    };

    fetchData();
  }, []);

  // const handleAccept = async (id) => {
  //   await Api.put(`/booking/accept/${id}`);

  //   setBookings(prev =>
  //     prev.map(b =>
  //       b._id === id ? { ...b, status: "confirmed" } : b
  //     )
  //   );
  // };

  // const handleReject = async (id) => {
  //   await Api.put(`/booking/reject/${id}`);

  //   setBookings(prev =>
  //     prev.map(b =>
  //       b._id === id ? { ...b, status: "rejected" } : b
  //     )
  //   );
  // };

  const now = new Date();

  const nextBooking = bookings
    .filter(b => b.status === "confirmed") // only confirmed
    .map(b => {
      const bookingDateTime = new Date(`${b.date}T${b.startTime}`);
      return { ...b, bookingDateTime };
    })
    .filter(b => b.bookingDateTime >= now) // future bookings only
    .sort((a, b) => a.bookingDateTime - b.bookingDateTime)[0]; // nearest

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-[100px] pb-12 px-8 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* 👋 1. WELCOME SECTION + QUICK ACTIONS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Welcome back, {profile?.userId?.fullName || "Talent"} 👋
            </h1>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-gray-500 font-medium">Here’s what’s happenin{stats?.weeklyEarnings || 0}g with your profile today</p>
              <span className="h-4 w-[1px] bg-gray-300"></span>
              {/* 🔥 Quick Earnings Insight */}
              <p className="text-emerald-600 font-bold text-sm flex items-center gap-1">
                <IndianRupee size={14} /> {stats?.weeklyEarnings || 0} earned this week
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-[14px] bg-gray-900 text-white hover:shadow-xl hover:shadow-gray-400 hover:-translate-y-1 transition-all duration-300">
              <Plus size={18} /> Add Portfolio
            </button> */}
            {/* <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-[14px] bg-white text-gray-700 border border-gray-100 hover:border-purple-200 hover:text-purple-600 hover:-translate-y-1 transition-all duration-300 shadow-sm">
              <Calendar size={18} /> Availability
            </button> */}
            <button 
            onClick={() => {navigate("/profile")}}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-[14px] bg-white text-gray-700 border border-gray-100 hover:border-purple-200 hover:text-purple-600 hover:-translate-y-1 transition-all duration-300 shadow-sm">
              <Eye size={18} /> View Profile
            </button>
          </div>
        </div>

        {/* 📅 UPCOMING BOOKING & EARNINGS BREAKDOWN */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-gradient-to-r from-purple-700 to-indigo-800 rounded-[2rem] p-8 text-white flex items-center justify-between overflow-hidden relative shadow-xl shadow-purple-100 hover:-translate-y-1 transition-transform duration-500 cursor-default">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} className="text-purple-300 fill-purple-300" />
                <p className="text-purple-200 text-xs font-black uppercase tracking-[0.2em]">Next Booking</p>
              </div>

              <h2 className="text-2xl font-bold">
                {nextBooking ? (
                  <>
                    Booking — <span className="text-purple-200 font-medium">
                      {nextBooking.eventLocation}
                    </span>
                  </>
                ) : "No upcoming bookings"}
              </h2>
              <div className="flex items-center gap-4 mt-4 text-sm font-bold opacity-90">
                {nextBooking && (
                  <>
                    <span className="bg-white/10 px-4 py-1.5 rounded-full border border-white/10">📅 {nextBooking.date}</span>
                    <span className="bg-white/10 px-4 py-1.5 rounded-full border border-white/10">⏰ {nextBooking.startTime}</span>
                  </>
                )}
              </div>
            </div>
            <div className="hidden sm:block opacity-10 transform scale-[2.5] rotate-[-15deg]">
              <Sparkles size={120} />
            </div>
          </div>

          <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm flex flex-col justify-center hover:shadow-md transition-all">
            <p className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-4">Earnings Breakdown</p>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-bold">This Month</span>
                <span className="text-lg font-black text-emerald-600">₹{stats?.thisMonthEarnings || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 font-medium">Last Month</span>
                <span className="text-gray-500 font-bold">₹{stats?.lastMonthEarnings || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/*  4. STAT CARDS with Hover Lift */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Bookings" value={stats?.totalBookings || 0} icon={<ShoppingBag size={20} />} color="blue" />
          <StatCard title="Pending Requests" value={stats?.pending || 0} icon={<Clock size={20} />} color="amber" />
          <StatCard title="Completed Jobs" value={stats?.completed || 0} icon={<CheckCircle2 size={20} />} color="emerald" />
          <StatCard title="Total Earnings" value={`₹${stats?.totalEarnings || 0}`} icon={<IndianRupee size={20} />} color="purple" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* 📅 RECENT BOOKING REQUESTS */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-gray-900">Recent Booking Requests</h3>
              <button
                onClick={() => navigate("/bookings")}
                className="flex items-center gap-1 bg-purple-50 text-purple-600 px-4 py-2 rounded-xl font-black text-xs hover:bg-purple-600 hover:text-white transition-all uppercase tracking-wider">
                View All Requests <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <BookingItem
                    key={booking._id}
                    id={booking._id}
                    name={booking.userId?.fullName}
                    date={booking.date}
                    time={`${booking.startTime} - ${booking.endTime}`}
                    location={booking.eventLocation}
                    budget={booking.totalPrice}
                    status={booking.status}
                  />
                ))
              ) : (
                <EmptyState />
              )}
            </div>
          </div>

          {/* 📊 PERFORMANCE & GROWTH */}
          <div className="space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold text-gray-900">Performance</h3>
                {/* ⚡ 3. Response Speed Badge */}
                <div className="bg-purple-50 text-purple-600 px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-black border border-purple-100">
                  <Zap size={10} fill="currentColor" /> FAST RESPONDER
                </div>
              </div>
              <div className="space-y-6">
                <PerformanceMetric label="Profile Views" value={profile?.profileViews || 0} detail="Last 7 days" icon={<Eye size={20} />} color="text-blue-500" />
                <PerformanceMetric label="Rating" value={`${profile?.talentRating || 0}/5`} detail={`${profile?.totalReviews || 0} Reviews`} icon={<Star size={20} fill="#f59e0b" className="text-amber-500" />} color="text-amber-500" />
                <PerformanceMetric label="Response Time" value="2 hrs" detail="" icon={<Clock size={20} />} color="text-purple-500" />
              </div>
            </div>

            {/* <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group cursor-pointer hover:-translate-y-2 transition-all duration-500">
              <div className="relative z-10">
                <p className="text-xs font-black text-purple-400 uppercase tracking-widest">Growth Insight</p>
                <p className="text-2xl font-black mt-2">15% Visibility Increase</p>
                <button className="mt-6 flex items-center gap-2 text-sm font-bold text-white/70 group-hover:text-white transition-colors">
                  View Full Analytics <ChevronRight size={16} />
                </button>
              </div>
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700">
                <TrendingUp size={140} />
              </div>
            </div> */}

          </div>
        </div>
      </div>
    </div>
  );
};

/* --- SUB-COMPONENTS --- */

// 4. Added Hover Lift (hover:-translate-y-2) and lifted shadow
const StatCard = ({ title, value, icon, trend, color }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 hover:shadow-2xl hover:shadow-purple-100 hover:-translate-y-2 transition-all duration-300 group cursor-default">
      <div className={`w-12 h-12 rounded-2xl ${colors[color]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h4 className="text-gray-400 font-bold text-xs uppercase tracking-wider">{title}</h4>
      <p className="text-3xl font-black text-gray-900 mt-1">{value}</p>
      <p className="text-[11px] font-bold text-gray-500 mt-2 flex items-center gap-1">
        {trend}
      </p>
    </div>
  );
};

const BookingItem = ({ id, name, date, time, location, budget, status, isToday, handleAccept, handleReject }) => {
  const statusColors = {
    pending: "bg-amber-50 text-amber-600 border-amber-100",
    confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100",
    rejected: "bg-red-50 text-red-600 border-red-100"
  };

  return (
    <div className="group p-5 rounded-3xl border border-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-100 transition-all duration-300 border-l-4 border-l-purple-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h5 className="font-black text-gray-900 text-lg">{name}</h5>
            {/* Dynamic Today Badge for Requests */}
            {isToday && <span className="bg-orange-100 text-orange-600 text-[9px] font-black px-2 py-0.5 rounded-md uppercase">Today</span>}
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase border ${statusColors[status]}`}>
              {status}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-bold text-gray-500">
            <span className={`flex items-center gap-1.5 ${isToday ? 'text-orange-600' : ''}`}>
              <Calendar size={14} className={isToday ? 'text-orange-500' : 'text-purple-500'} /> {isToday ? 'Today' : date}
            </span>
            <span className="flex items-center gap-1.5"><Clock size={14} className="text-purple-500" /> {time}</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} className="text-purple-500" /> {location}</span>
            <span className="flex items-center gap-1.5 bg-gray-900 text-white px-2 py-0.5 rounded-lg font-black tracking-tight">₹{budget}</span>
          </div>
        </div>

        {/* <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleAccept(id)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-100 transition-all font-bold text-sm">
            <Check size={18} /> Accept
          </button>
          <button
            onClick={() => handleReject(id)}
            className="p-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all">
            <X size={18} />
          </button>
        </div> */}
      </div>
    </div>
  );
};

const PerformanceMetric = ({ label, value, detail, icon, color }) => (
  <div className="flex items-center justify-between group cursor-default">
    <div className="flex items-center gap-4">
      <div className={`p-2 rounded-xl bg-gray-50 ${color} group-hover:scale-110 transition-transform duration-300`}>{icon}</div>
      <div>
        <p className="font-black text-gray-900 text-sm">{value}</p>
        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-tight">{label}</p>
      </div>
    </div>
    <span className="text-[11px] font-black text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">{detail}</span>
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
      <Search size={32} />
    </div>
    <h4 className="text-lg font-bold text-gray-900">No booking requests yet</h4>
    <button className="mt-6 px-6 py-2.5 bg-purple-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-purple-200">
      Explore Opportunities
    </button>
  </div>
);

export default TalentDashboard;