import React from 'react';
import { Calendar, Clock, MapPin, IndianRupee, Check, X, Eye, Star } from 'lucide-react';

const RequestCard = ({ request, onView, onAccept, onReject, onRate }) => {

  const statusConfig = {
  pending: "text-amber-600 bg-amber-50 border-amber-100",
  confirmed: "text-emerald-600 bg-emerald-50 border-emerald-100",
  rejected: "text-red-600 bg-red-50 border-red-100",
  completed: "text-blue-600 bg-blue-50 border-blue-100"
};

  return (
    <div className="group bg-white p-6 rounded-[2.5rem] border border-gray-100 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-50 transition-all duration-300">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

        {/* 👤 Profile Section */}
        <div className="flex items-center gap-4 min-w-[200px]">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-lg">
            {request.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-black text-gray-900 text-lg leading-tight">{request.name}</h4>
            <p className="text-purple-600 font-bold text-sm mt-1">{request.type}</p>
          </div>
        </div>

        {/* 📅 Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
          <InfoItem icon={<Calendar size={14} />} text={request.date} />
          <InfoItem icon={<Clock size={14} />} text={request.time} />
          <InfoItem icon={<MapPin size={14} />} text={request.location} />
          <div className="flex items-center gap-2 bg-gray-900 text-white w-fit px-3 py-1 rounded-xl font-black text-xs tracking-tight">
            <IndianRupee size={12} /> {request.budget}
          </div>
        </div>

        {/* ⚡ Actions Section */}
        <div className="flex items-center gap-3">
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${statusConfig[request.status.toLowerCase()]}`}>
            {request.status.toUpperCase()}
          </span>

          <div className="flex items-center gap-2">
            {request.status.toLowerCase()  === 'pending' && (
              <>
                <button onClick={onAccept} className="p-3 rounded-2xl bg-emerald-600 text-white hover:scale-110 transition-all">
                  <Check size={18} />
                </button>
                <button onClick={onReject} className="p-3 rounded-2xl bg-red-50 text-red-500 hover:scale-110 transition-all">
                  <X size={18} />
                </button>
              </>
            )}

            <button
              onClick={onView}
              className="p-3 rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
            >
              <Eye size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-gray-500 font-bold text-[13px]">
    <span className="text-purple-500">{icon}</span>
    {text}
  </div>
);

export default RequestCard;