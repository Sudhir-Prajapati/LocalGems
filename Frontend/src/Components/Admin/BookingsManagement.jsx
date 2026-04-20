import React, { useEffect, useState } from 'react';
import {
  Search, Calendar, Clock, MapPin,
  CheckCircle2, AlertTriangle, XCircle,
  MoreVertical, Eye, Download, Filter,
  CreditCard, User, Star, ArrowUpDown,
  Check, X, Trash2
} from 'lucide-react';
import Api from "../../api/axios";

const BookingsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [bookings, setBookings] = useState([]);

  const [stats, setStats] = useState({
    totalBookings: 0,
    pending: 0,
    confirmed: 0,
    rejected: 0,
  });

  console.log("booking : ", bookings)

  const handleStatusUpdate = (id, newStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
    setSelectedBooking(null);
  };

  const filteredBookings = bookings.filter((b) => {
    const search = searchTerm.toLowerCase();

    const matchSearch =
      b.id?.toLowerCase().includes(search) ||
      b.user?.toLowerCase().includes(search) ||
      b.talent?.toLowerCase().includes(search) ||
      b.uEmail?.toLowerCase().includes(search) ||
      b.tEmail?.toLowerCase().includes(search) ||
      b.location?.toLowerCase().includes(search) ||
      b.date?.toLowerCase().includes(search) ||
      b.status?.toLowerCase().includes(search) ||
      b.amount?.toLowerCase().includes(search);

    const matchStatus =
      statusFilter === "All" || b.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const capitalize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await Api.get("/admin/bookings");

        const responseforcard = await Api.get("/admin/stats");

        const formatted = res.data.data.map(b => ({
          id: b._id,
          user: b.userId?.fullName || "Unknown",
          uEmail: b.userId?.email || "",
          tEmail: b.talentId?.userId?.email || "",
          talent: b.talentId?.userId?.fullName || "Unknown",
          skill: b.talentId?.primarySkill || "",
          date: b.date,
          time: `${b.startTime} - ${b.endTime}`,
          location: b.eventLocation,
          amount: `₹${b.totalPrice}`,
          status: capitalize(b.status),
          payment: "Paid", // (you can improve later)
          isUrgent: false,
        }));

        setBookings(formatted);
        setStats(responseforcard.data.data);

      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">

      {/* 📅 1. PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Bookings Management</h1>
          <p className="text-slate-500 font-bold mt-1 text-sm">Track schedules, payments, and fulfillment status</p>
        </div>
        {/* <button className="flex items-center gap-2 px-6 py-3 bg-[#0F172A] text-white rounded-2xl font-black text-xs hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
          <Download size={16}/> Export Data
        </button> */}
      </div>

      {/* 📊 3. QUICK STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Bookings" value={stats.totalBookings}  color="blue" />
        <StatCard label="Pending" value={stats.pending} color="orange" />
        <StatCard label="Completed" value={stats.confirmed} color="emerald" />
        <StatCard label="Rejected" value={stats.rejected} color="red" />
      </div>

      {/* 🔍 2. SEARCH + FILTERS */}
      <div className="bg-white p-5 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by ID, User, or Talent..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {['All', 'Pending', 'Confirmed', 'Completed', 'Rejected'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all whitespace-nowrap
                ${statusFilter === s ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* 📄 4. BOOKINGS TABLE */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">🆔 ID & Parties</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">📅 Schedule</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">💰 Amount</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">📊 Status</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredBookings.length > 0 ? filteredBookings.map((b) => (
                <tr key={b.id} className={`group hover:bg-slate-50/80 transition-colors ${b.isUrgent ? 'bg-orange-50/30' : ''}`}>
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center w-12 h-12 bg-white border border-slate-100 rounded-xl text-[10px] font-black text-slate-400 shadow-sm">
                        #LG
                        <span className="text-slate-900 leading-none">{b.id.split('-')[1]}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-black text-slate-900 text-sm">{b.user}</p>
                          <span className="text-slate-300">→</span>
                          <p className="font-black text-blue-600 text-sm">{b.talent}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-[10px] font-bold text-slate-400 mt-0.5">{b.uEmail}</p>
                          <span className="text-slate-300">→</span>
                          <p className="text-[10px] font-bold text-slate-400 mt-0.5">{b.tEmail}</p>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                        <Calendar size={12} className="text-blue-500" /> {b.date}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wide">
                        <Clock size={12} /> {b.time}
                        {b.isUrgent && <span className="ml-2 flex items-center gap-1 text-orange-600 animate-pulse"><AlertTriangle size={10} /> URGENT</span>}
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <p className="font-black text-slate-900">{b.amount}</p>
                    {/* <span className={`text-[9px] font-black uppercase tracking-widest ${b.payment === 'Paid' ? 'text-emerald-500' : 'text-orange-500'}`}>
                      ● {b.payment}
                    </span> */}
                  </td>
                  <td className="p-6">
                    <div className="flex justify-center">
                      <BookingStatusBadge status={b.status} />
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {/* {b.status === 'Pending' && (
                        <button onClick={() => handleStatusUpdate(b.id, 'Confirmed')} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all" title="Confirm"><Check size={18}/></button>
                      )}
                      {b.status === 'Confirmed' && (
                        <button onClick={() => handleStatusUpdate(b.id, 'Completed')} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all" title="Mark Complete"><CheckCircle2 size={18}/></button>
                      )} */}
                      <button onClick={() => setSelectedBooking(b)} className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-[#0F172A] hover:text-white transition-all"><Eye size={18} /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="p-24 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-4"><Calendar size={32} /></div>
                      <p className="font-black text-slate-400 uppercase tracking-widest">No Bookings Found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 📦 5. BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => setSelectedBooking(null)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">

            {/* Modal Header */}
            <div className="bg-slate-50 p-8 border-b border-slate-100 flex justify-between items-center">
              <div>
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">Booking Ticket</span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">#{selectedBooking.id}</h3>
              </div>
              <button onClick={() => setSelectedBooking(null)} className="p-3 bg-white hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all shadow-sm"><X size={20} /></button>
            </div>

            <div className="p-10 space-y-10">
              {/* Parties Info */}
              <div className="grid grid-cols-2 gap-8">
                <PartyInfo icon={<User />} label="Customer" name={selectedBooking.user} email={selectedBooking.uEmail} />
                <PartyInfo icon={<Star />} label="Talent/Provider" name={selectedBooking.talent} email={selectedBooking.skill} color="text-blue-600" />
              </div>

              {/* Event Info */}
              <div className="bg-slate-50 rounded-[2rem] p-8 grid grid-cols-3 gap-4">
                <InfoBlock label="Date" value={selectedBooking.date} />
                <InfoBlock label="Time" value={selectedBooking.time} />
                <InfoBlock label="Location" value={selectedBooking.location} />
              </div>

              {/* Financials & Status */}
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center"><CreditCard size={24} /></div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Payment</p>
                    <p className="text-xl font-black text-slate-900 mt-1">{selectedBooking.amount} <span className="text-xs font-bold text-emerald-500 uppercase ml-2">{selectedBooking.payment}</span></p>
                  </div>
                </div>
                <BookingStatusBadge status={selectedBooking.status} size="lg" />
              </div>

              {/* Actions Footer */}
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                {/* {selectedBooking.status !== 'Cancelled' && (
                  <button 
                    onClick={() => handleStatusUpdate(selectedBooking.id, 'Cancelled')}
                    className="flex-1 py-4 bg-white border border-red-100 text-red-600 rounded-2xl font-black text-sm hover:bg-red-50 transition-all flex items-center justify-center gap-2"
                  >
                    <XCircle size={18}/> Cancel Booking
                  </button>
                )}
                <button className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-blue-600 transition-all shadow-xl">
                   Download Invoice (PDF)
                </button> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- SUB-COMPONENTS ---

const StatCard = ({ label, value, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</p>
    <div className="flex items-end justify-between mt-3">
      <h3 className="text-2xl font-black text-slate-900">{value}</h3>
      <div className={`w-2 h-2 rounded-full bg-${color}-500 shadow-[0_0_10px_rgba(0,0,0,0.1)]`}></div>
    </div>
  </div>
);

const BookingStatusBadge = ({ status, size = 'sm' }) => {
  const styles = {
    Pending: 'bg-amber-50 text-amber-600 border-amber-100',
    Confirmed: 'bg-blue-50 text-blue-600 border-blue-100',
    Completed: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Cancelled: 'bg-red-50 text-red-600 border-red-100',
  };
  return (
    <span className={`${size === 'lg' ? 'px-6 py-2.5 text-xs' : 'px-4 py-1.5 text-[9px]'} rounded-full font-black uppercase tracking-widest border ${styles[status]}`}>
      {status}
    </span>
  );
};

const PartyInfo = ({ icon, label, name, email, color = "text-slate-900" }) => (
  <div className="flex gap-4">
    <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 shadow-sm">
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</p>
      <p className={`text-base font-black mt-1 ${color}`}>{name}</p>
      <p className="text-[11px] font-bold text-slate-400 mt-0.5">{email}</p>
    </div>
  </div>
);

const InfoBlock = ({ label, value }) => (
  <div className="text-center">
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className="text-sm font-black text-slate-900 mt-1">{value}</p>
  </div>
);

export default BookingsManagement;