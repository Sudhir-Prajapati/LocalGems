import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const AvailabilitySection = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
          <Calendar size={24} />
        </div>
        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Availability Settings</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {days.map((day) => (
          <div key={day} className="flex items-center justify-between p-5 bg-gray-50 rounded-[1.5rem] border border-transparent hover:border-purple-100 transition-all group">
            <span className="font-black text-gray-700">{day}</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                <Clock size={14} className="text-purple-500" />
                <span className="text-xs font-bold text-gray-500">09:00 AM - 05:00 PM</span>
              </div>
              <button className="text-[10px] font-black text-purple-600 uppercase tracking-widest px-3 py-1 bg-purple-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailabilitySection;