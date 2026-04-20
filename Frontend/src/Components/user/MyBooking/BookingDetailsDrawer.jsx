import React from 'react';
import { 
  X, Download, MapPin, Calendar, 
  Clock, ShieldCheck, HelpCircle, 
  ChevronRight, CreditCard 
} from 'lucide-react';

// 💡 1. Add these to your tailwind.config.js or a global CSS file for the animation
/*
  keyframes: {
    'slide-in-right': {
      '0%': { transform: 'translateX(100%)' },
      '100%': { transform: 'translateX(0)' },
    }
  },
  animation: {
    'slide-in-right': 'slide-in-right 0.3s ease-out',
  }
*/

const BookingDetailsDrawer = ({ isOpen, onClose, booking = STATIC_BOOKING }) => {
  // 💡 ADD HERE: Logic to prevent body scroll when drawer is open
  // useEffect(() => { if(isOpen) document.body.style.overflow = 'hidden'; ... }, [isOpen])

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl animate-slide-in-right overflow-y-auto no-scrollbar">
        
        {/* --- HEADER --- */}
        <div className="p-6 border-b border-gray-50 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
          <div>
            <h2 className="text-xl font-black text-gray-900">Booking Details</h2>
            <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">
                ID: #{booking.id}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          
          {/* --- 1. STATUS TRACKER --- */}
          {/* 💡 ADD HERE: Conditional colors based on booking.status (Yellow for Pending, Red for Cancelled) */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Live Status</h4>
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-2xl border border-green-100">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-100">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="font-black text-green-700 text-sm">Booking {booking.status}</p>
                <p className="text-green-600/70 text-xs font-bold">Everything is set for your event!</p>
              </div>
            </div>
          </div>

          {/* --- 2. TALENT SUMMARY --- */}
          <div className="p-5 rounded-[2rem] bg-gray-50 border border-gray-100 flex items-center gap-4">
            <img 
                src={booking.img} 
                className="w-16 h-16 rounded-2xl object-cover shadow-md" 
                alt="Talent" 
            />
            <div>
              <h3 className="font-black text-gray-900">{booking.name}</h3>
              <p className="text-purple-600 font-bold text-xs">{booking.skill}</p>
              {/* 💡 ADD HERE: Link to the actual Talent Profile page */}
              {/* <button className="mt-1 flex items-center gap-1 text-[10px] font-black text-gray-400 hover:text-purple-600 transition-colors">
                VIEW PROFILE <ChevronRight size={12} />
              </button> */}
            </div>
          </div>

          {/* --- 3. EVENT INFO --- */}
          <div className="grid grid-cols-2 gap-4">
             <div className="p-4 rounded-2xl border border-gray-100">
                <Calendar size={16} className="text-purple-600 mb-2" />
                <p className="text-[10px] font-black text-gray-400 uppercase">Date</p>
                <p className="text-sm font-black text-gray-900">{booking.date}</p>
             </div>
             <div className="p-4 rounded-2xl border border-gray-100">
                <Clock size={16} className="text-purple-600 mb-2" />
                <p className="text-[10px] font-black text-gray-400 uppercase">Time</p>
                <p className="text-sm font-black text-gray-900">{booking.time}</p>
             </div>
             <div className="col-span-2 p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
                <MapPin size={16} className="text-purple-600" />
                <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase">Venue</p>
                    <p className="text-sm font-black text-gray-900">{booking.loc}</p>
                </div>
             </div>
          </div>

          {/* --- 4. PAYMENT BREAKDOWN --- */}
          {/* <div className="space-y-4">
            <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Payment Summary</h4>
            <div className="space-y-3 px-2">
              <div className="flex justify-between text-sm font-bold text-gray-500">
                <span>Performance Fee</span>
                <span className="text-gray-900">₹{booking.price}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-500">
                <span>Platform Fee</span>
                <span className="text-gray-900">₹{booking.platformFee}</span>
              </div>
              💡 ADD HERE: Taxes or GST calculation if required
              <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between">
                <span className="font-black text-gray-900">Total Paid</span>
                <span className="font-black text-purple-600 text-lg">₹{booking.total}</span>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsDrawer;