 import React from 'react';
import {
  TrendingUp, Users, Star, DollarSign, 
  ShoppingBag, Clock, CheckCircle2,
  UserPlus, Calendar, ChevronRight,
  CheckCircle, XCircle, Zap, Activity
} from 'lucide-react';
import { useEffect, useState } from "react";
import Api from "../../api/axios";

const AdminDashboard = ({ setActiveTab }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await Api.get("/admin/stats");
        setStats(res.data.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();

    const interval = setInterval(() => {
    fetchStats();
  }, 5000); // refresh every 5 sec

  return () => clearInterval(interval);

  
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 📊 1. TOP STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Users" value={stats?.totalUsers || 0} icon={<Users />} color="blue" onClick={() => setActiveTab('Users')} />
        <StatCard label="Active Talents" value={stats?.totalTalents || 0} icon={<Star />} color="purple" onClick={() => setActiveTab('Talents')} />
        <StatCard label="Total Bookings" value={stats?.totalBookings || 0} icon={<ShoppingBag />} color="emerald" onClick={() => setActiveTab('Bookings')} />
        <StatCard label="Total Revenue" value={`₹${stats?.totalRevenue || 0}`} icon={<DollarSign />} color="orange" onClick={() => console.log("Navigate to Finance")} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 📈 2. BOOKING ANALYTICS (Left Side) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col group transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-black text-slate-800 text-xl tracking-tight">Booking Analytics</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Real-time performance</p>
            </div>
            <select className="text-xs font-black bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 outline-none cursor-pointer hover:bg-slate-100 transition-colors">
              <option>Last 7 Days</option>
            </select>
          </div>

          <div className="h-72 bg-slate-50/30 rounded-[2rem] flex items-end justify-between p-8 relative overflow-hidden border border-slate-100/50">
            <div className="absolute inset-0 flex flex-col justify-between p-8 opacity-5 pointer-events-none">
              {[...Array(5)].map((_, i) => <hr key={i} className="border-slate-900" />)}
            </div>

            {stats?.chartData?.map((item, i) => (
              <div key={i} className="group/bar relative flex flex-col items-center flex-1">
                
                <div 
                  className="w-10 md:w-14 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-xl transition-all duration-500 hover:to-blue-300 hover:shadow-xl"
                  style={{ height: `${item.count * 20}px` }}
                >
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[10px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover/bar:opacity-100">
                    {item.count} Bookings
                  </div>
                </div>

                <span className="mt-4 text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                  {item.date}
                </span>

              </div>
            ))}
          </div>
        </div>

        {/* 🚀 3. STATUS BENTO GRID & REVENUE (Right Side) */}
        <div className="bg-[#0b0f1a] p-8 rounded-[2.5rem] text-white flex flex-col shadow-2xl shadow-blue-900/20 relative overflow-hidden">
          {/* Subtle Glow Effect */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-[80px] -mr-20 -mt-20"></div>

          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                <Activity size={20} className="text-blue-400" />
              </div>
              <h3 className="font-black text-lg tracking-tight">Booking Pulse</h3>
            </div>
            {/* <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Live</span>
            </div> */}
          </div>

          {/* Status Bento Items */}
          <div className="grid grid-cols-2 gap-4 flex-1 relative z-10">
            {/* Pending - Full Width */}
            <div className="col-span-2 bg-white/5 border border-white/10 p-6 rounded-[2rem] flex items-center justify-between group cursor-pointer hover:bg-white/10 hover:border-orange-500/30 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-400 group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Awaiting Action</p>
                  <h4 className="text-2xl font-black">Pending</h4>
                </div>
              </div>
              <span className="text-4xl font-black text-orange-400 group-hover:translate-x-[-4px] transition-transform tracking-tighter">{stats?.pending || 0}</span>
            </div>

            {/* Confirmed */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem] group cursor-pointer hover:bg-white/10 hover:border-emerald-500/30 transition-all active:scale-95">
              <CheckCircle size={22} className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">Confirmed</p>
              <h4 className="text-2xl font-black mt-1 text-emerald-400">{stats?.confirmed || 0}</h4>
            </div>

            {/* Rejected */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-[2rem] group cursor-pointer hover:bg-white/10 hover:border-red-500/30 transition-all active:scale-95">
              <XCircle size={22} className="text-red-400 mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">Rejected</p>
              <h4 className="text-2xl font-black mt-1 text-red-400">{stats?.rejected || 0}</h4>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

// 🖱️ STAT CARD COMPONENT
const StatCard = ({ label, value, context, icon, color, onClick }) => {
  const colorSchemes = {
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
    purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600",
    orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-600",
  };

  const glowSchemes = {
    blue: "group-hover:bg-blue-500/10",
    purple: "group-hover:bg-purple-500/10",
    emerald: "group-hover:bg-emerald-500/10",
    orange: "group-hover:bg-orange-500/10",
  };

  return (
    <button
      onClick={onClick}
      className="text-left w-full bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group cursor-pointer active:scale-95 outline-none relative overflow-hidden"
    >
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl transition-all ${glowSchemes[color]}`}></div>
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className={`p-3.5 rounded-2xl transition-all duration-500 shadow-sm group-hover:text-white ${colorSchemes[color]}`}>
          {React.cloneElement(icon, { size: 22 })}
        </div>
        {context && <span className="text-[8px] font-black text-slate-300 uppercase mt-2 tracking-widest">{context}</span>}
      </div>
      <div className="relative z-10">
        <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{label}</h4>
        <div className="flex items-end justify-between mt-1">
          <p className="text-3xl font-black text-slate-900 tracking-tighter leading-none">{value}</p>
          <div className="w-9 h-9 bg-slate-50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-4 transition-all duration-300">
            <ChevronRight size={18} className="text-blue-600" />
          </div>
        </div>
      </div>
    </button>
  );
};

export default AdminDashboard;

// import React from 'react';
// import {
//   TrendingUp, Users, Star, DollarSign, 
//   ShoppingBag, Clock, CheckCircle2,
//   UserPlus, Calendar, ChevronRight,
//   CheckCircle, XCircle, Zap, Activity
// } from 'lucide-react';
// import { useEffect, useState } from "react";
// import Api from "../../api/axios";

// const AdminDashboard = ({ setActiveTab }) => {
//   const [stats, setStats] = useState(null);

//   const activities = [
//     { id: 1, text: 'Rahul Sharma signed up', time: '2 mins ago', icon: <UserPlus size={14} />, color: 'text-blue-600', bg: 'bg-blue-50' },
//     { id: 2, text: 'Booking #1280 created', time: '15 mins ago', icon: <Calendar size={14} />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
//     { id: 3, text: 'Talent "Sana Music" approved', time: '1 hour ago', icon: <CheckCircle2 size={14} />, color: 'text-purple-600', bg: 'bg-purple-50' },
//   ];

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await Api.get("/admin/stats");
//         setStats(res.data.data);
//       } catch (error) {
//         console.error("Error fetching stats:", error);
//       }
//     };
//     fetchStats();
//   }, []);

//   return (
//     <div className="space-y-6 animate-in fade-in duration-700 p-2">
      
//       {/* 📊 1. TOP STAT CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         <StatCard label="Total Users" value={stats?.totalUsers || "4"} icon={<Users />} color="blue" onClick={() => setActiveTab('Users')} />
//         <StatCard label="Active Talents" value={stats?.totalTalents || "4"} icon={<Star />} color="purple" onClick={() => setActiveTab('Talents')} />
//         <StatCard label="Total Bookings" value={stats?.totalBookings || "5"} icon={<ShoppingBag />} color="emerald" onClick={() => setActiveTab('Bookings')} />
//         <StatCard label="Total Revenue" value={`₹${stats?.totalRevenue || "4000"}`} icon={<DollarSign />} color="orange" />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
//         {/* 📈 2. BOOKING ANALYTICS CHART */}
//         <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h3 className="text-slate-800 text-xl font-bold tracking-tight">Booking Analytics</h3>
//               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time performance</p>
//             </div>
//             <select className="text-[10px] font-bold bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 outline-none hover:bg-slate-100 transition-colors">
//               <option>Last 7 Days</option>
//               <option>Last 30 Days</option>
//             </select>
//           </div>

//           <div className="h-64 flex items-end justify-between gap-4 px-2">
//             {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
//               <div key={i} className="group relative flex flex-col items-center flex-1">
//                 <div 
//                   style={{ height: `${h * 2}px` }}
//                   className="w-full max-w-[40px] bg-slate-100/80 rounded-t-xl group-hover:bg-blue-500 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-blue-500/20"
//                 />
//                 <span className="mt-4 text-[9px] font-bold text-slate-400 uppercase">Apr {24+i}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 🚀 3. STATUS BENTO GRID & REVENUE */}
//         <div className="bg-[#0b0f1a] p-6 rounded-[2.5rem] text-white flex flex-col shadow-xl border border-white/5 relative overflow-hidden">
//           {/* Decorative Glow */}
//           <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] -mr-16 -mt-16"></div>

//           <div className="flex items-center justify-between mb-8">
//             <div className="flex items-center gap-3">
//               <Activity size={18} className="text-blue-400" />
//               <h3 className="text-base font-bold tracking-tight">Booking Pulse</h3>
//             </div>
//             <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
//               <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
//               <span className="text-[8px] font-bold text-emerald-500 uppercase">Live</span>
//             </div>
//           </div>

//           {/* Status Bento */}
//           <div className="grid grid-cols-2 gap-3 flex-1">
//             <div className="col-span-2 bg-white/5 border border-white/10 p-5 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-all">
//               <div className="flex items-center gap-4">
//                 <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400">
//                   <Clock size={20} />
//                 </div>
//                 <div>
//                   <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">Awaiting</p>
//                   <h4 className="text-lg font-bold">Pending</h4>
//                 </div>
//               </div>
//               <span className="text-3xl font-light text-orange-400">03</span>
//             </div>

//             <div className="bg-white/5 border border-white/10 p-4 rounded-3xl hover:bg-white/10 transition-all">
//               <CheckCircle size={18} className="text-emerald-400 mb-2" />
//               <p className="text-slate-400 text-[8px] font-bold uppercase tracking-widest">Confirmed</p>
//               <h4 className="text-xl font-bold text-emerald-400">01</h4>
//             </div>

//             <div className="bg-white/5 border border-white/10 p-4 rounded-3xl hover:bg-white/10 transition-all">
//               <XCircle size={18} className="text-red-400 mb-2" />
//               <p className="text-slate-400 text-[8px] font-bold uppercase tracking-widest">Rejected</p>
//               <h4 className="text-xl font-bold text-red-400">01</h4>
//             </div>
//           </div>

//           {/* Premium Revenue Footer */}
//           <div className="mt-8 p-5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] shadow-lg shadow-blue-900/40">
//             <div className="flex justify-between items-center">
//               <div>
//                 <p className="text-blue-100 text-[9px] font-bold uppercase tracking-widest">Today's Revenue</p>
//                 <h4 className="text-xl font-bold text-white">₹4,000</h4>
//               </div>
//               <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
//                 <Zap size={18} className="text-white fill-white" />
//               </div>
//             </div>
//             <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[8px] font-bold text-blue-100 uppercase">
//               <span>Updated 1m ago</span>
//               <div className="flex -space-x-1.5">
//                 {[1, 2, 3].map(i => <div key={i} className="w-4 h-4 rounded-full border border-blue-600 bg-slate-800" />)}
//               </div>
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// // --- SUB-COMPONENTS ---
// const StatCard = ({ label, value, icon, color, onClick }) => {
//   const schemes = {
//     blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
//     purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
//     emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600",
//     orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-600",
//   };

//   return (
//     <button onClick={onClick} className="text-left w-full bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group active:scale-95 outline-none overflow-hidden">
//       <div className={`p-2.5 w-fit rounded-xl transition-all duration-500 group-hover:text-white ${schemes[color]}`}>
//         {React.cloneElement(icon, { size: 18 })}
//       </div>
//       <div className="mt-6">
//         <h4 className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">{label}</h4>
//         <div className="flex items-end justify-between mt-1">
//           <p className="text-2xl font-bold text-slate-800 tracking-tight leading-none">{value}</p>
//           <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-600 transition-all" />
//         </div>
//       </div>
//     </button>
//   );
// };

// export default AdminDashboard;