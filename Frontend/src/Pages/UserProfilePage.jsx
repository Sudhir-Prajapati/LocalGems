import React from 'react';
import {
  Mail, MapPin, Phone, Calendar,
  ShieldCheck, LogOut,
  CheckCircle, Camera,
  UserCheck, Clock
} from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const UserProfilePage = () => {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();

  const getInitials = (name) => {
    if (!name) return "U";
    const words = name.split(" ");
    return words.length > 1
      ? (words[0][0] + words[1][0]).toUpperCase()
      : words[0][0].toUpperCase();
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FD]">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
        <p className="text-purple-600 font-black text-sm uppercase tracking-widest">Loading Profile</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FD] pb-20 pt-32">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT COLUMN: IDENTITY CARD */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-white/60 relative overflow-hidden">
              {/* Soft Background Accent */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-purple-600/10 to-indigo-500/10" />

              <div className="relative flex flex-col items-center">
                {/* Profile Avatar Logic */}
                <div className="relative mb-6">
                  <div className="w-36 h-36 rounded-[2.5rem] overflow-hidden ring-8 ring-[#F8F9FD] shadow-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center">

                    <span className="text-5xl font-black text-white tracking-tighter drop-shadow-md">
                      {getInitials(user?.fullName)}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-1">{user?.fullName || "Guest User"}</h2>

                <div className="flex items-center gap-2 mb-8">
                  <span className="bg-purple-50 text-purple-700 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-wider border border-purple-100">
                    {user?.role}
                  </span>
                  <span className={`text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-wider border ${user?.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      : 'bg-red-50 text-red-700 border-red-100'
                    }`}>
                    {user?.status}
                  </span>
                </div>

                <div className="w-full pt-6 border-t border-gray-50">
                  <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-red-50/50 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 font-black text-sm group"
                  >
                    <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                    Logout Account
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INFORMATION CARD */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-white/60 h-full">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl text-white shadow-lg shadow-purple-100">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Personal Information</h3>
                    <p className="text-gray-400 text-xs font-bold">Manage your private details and account status</p>
                  </div>
                </div>

                {user?.isProfileComplete ? (
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-5 py-2.5 rounded-2xl text-[11px] font-black border border-emerald-100 self-start">
                    <ShieldCheck size={16} /> VERIFIED PROFILE
                  </div>
                ) : (
                  <button className="bg-amber-50 text-amber-700 px-5 py-2.5 rounded-2xl text-[11px] font-black border border-amber-100 hover:bg-amber-100 transition-colors self-start">
                    COMPLETE PROFILE
                  </button>
                )}
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-16">
                <InfoItem
                  icon={<Mail size={20} />}
                  label="Email Address"
                  value={user?.email}
                  theme="text-blue-600 bg-blue-50"
                />
                <InfoItem
                  icon={<Phone size={20} />}
                  label="Phone Number"
                  value={user?.phone || "Not provided"}
                  theme="text-emerald-600 bg-emerald-50"
                />
                <InfoItem
                  icon={<MapPin size={20} />}
                  label="Current Location"
                  value={
                    user?.state && user?.city
                      ? `${user.state}, ${user.city}`
                      : "Not set"
                  }
                  theme="text-rose-600 bg-rose-50"
                />
                <InfoItem
                  icon={<Calendar size={20} />}
                  label="Gender Identity"
                  value={user?.gender || "Not specified"}
                  theme="text-purple-600 bg-purple-50"
                />
                <InfoItem
                  icon={<Clock size={20} />}
                  label="Member Since"
                  value={new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  theme="text-orange-600 bg-orange-50"
                />
                <InfoItem
                  icon={<CheckCircle size={20} />}
                  label="Profile Status"
                  value={user?.isProfileComplete ? "Fully Completed" : "Action Required"}
                  theme="text-indigo-600 bg-indigo-50"
                />
              </div>

              {/* Bottom Decorative Element */}
              <div className="mt-16 p-6 bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 flex items-center justify-center">
                <p className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.2em]">LocalGems Secure Profile Data</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ icon, label, value, theme }) => (
  <div className="group flex items-center gap-5">
    <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 duration-300 ${theme}`}>
      {icon}
    </div>
    <div className="flex flex-col">
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
      <p className="text-gray-900 font-extrabold text-base">{value}</p>
    </div>
  </div>
);

export default UserProfilePage;