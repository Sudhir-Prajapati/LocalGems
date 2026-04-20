import React, { useState, useEffect } from 'react';
import {
  Search, MapPin, MoreVertical, Eye,
  UserX, UserCheck, X, Briefcase, Mail, Clock, ExternalLink
} from 'lucide-react';
import Api from "../../api/axios";

const TalentManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [talents, setTalents] = useState([]);
  const [viewingTalent, setViewingTalent] = useState(null);

  const fetchTalents = async () => {
    try {
      const res = await Api.get("/admin/talents");

      const formattedTalents = res.data.data.map(t => ({
        id: t._id,
        userId: t.userId?._id,
        name: t.userId?.fullName || "No Name",
        email: t.userId?.email,
        skill: t.primarySkill || "No Skill",
        location: `${t.userId?.city || ""}, ${t.userId?.state || ""}`,
        status: t.userId?.status === "active" ? "Active" : "Inactive",
        userblock: t.userId?.userblock || "No",
        joined: new Date(t.createdAt).toLocaleDateString(),
      }));

      setTalents(formattedTalents);

    } catch (error) {
      console.error("Error fetching talents:", error);
    }
  };
  useEffect(() => {
    fetchTalents();
  }, []);

  const handleBlockUser = async (id) => {
    try {
      await Api.put(`/admin/users/${id}/block`);
      
      await fetchTalents();
    } catch (error) {
      console.error("Block error:", error);
    }
  };

  const filteredTalents = talents.filter(t =>
    (t.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.skill?.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === 'All' || t.status === statusFilter)
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* 🔍 SEARCH + FILTERS */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or skill..."
            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {['All', 'Active', 'Inactive'].map(f => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                ${statusFilter === f ? 'bg-[#0F172A] text-white shadow-lg' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* 📄 TALENT TABLE */}
      {/* ... imports remain the same ... */}

      {/* 📄 TALENT TABLE */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Talent Details</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Joined Date</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Specialization</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Status</th>
                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredTalents.map((talent) => (
                <tr key={talent.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm border border-blue-100 shadow-sm">
                        {talent.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 leading-none">{talent.name}</p>
                        <p className="text-[11px] font-bold text-slate-400 mt-1.5 flex items-center gap-1 opacity-80">
                          <Mail size={10} /> {talent.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* 🗓️ JOINED DATE COLUMN */}
                  <td className="p-6 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100">
                      <Clock size={12} className="text-slate-400" />
                      <span className="text-xs font-black text-slate-600 italic">{talent.joined}</span>
                    </div>
                  </td>

                  <td className="p-6 text-center">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-black uppercase tracking-tight border border-blue-100">
                      {talent.skill}
                    </span>
                  </td>

                  <td className="p-6 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${talent.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      : 'bg-gray-50 text-gray-400 border-gray-100'
                      }`}>
                      {talent.status}
                    </span>
                  </td>

                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setViewingTalent(talent)}
                        className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-90"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleBlockUser(talent.userId)}
                        className={`p-2.5 rounded-xl transition-all active:scale-90 shadow-sm border ${talent.userblock === "Yes"
                          ? 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100'
                          : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-orange-600 hover:bg-orange-50'
                          }`}
                      >
                        {talent.userblock === "Yes"
                          ? <UserX size={18} />
                          : <UserCheck size={18} />
                        }
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ⚡ DETAILS DRAWER */}
      {viewingTalent && (
        <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setViewingTalent(null)}></div>
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl p-10 animate-in slide-in-from-right duration-500 overflow-y-auto">
            <button onClick={() => setViewingTalent(null)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl transition-all"><X size={20} /></button>

            <div className="mt-6 flex flex-col items-center">
              <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center text-3xl font-black shadow-xl mb-6">
                {viewingTalent.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-black text-slate-900">{viewingTalent.name}</h3>
              <p className="text-blue-600 font-black text-xs uppercase tracking-[0.2em] mt-2">{viewingTalent.skill}</p>
            </div>

            <div className="mt-12 space-y-6">
              <h4 className="font-black text-slate-900 text-[10px] border-b border-slate-100 pb-4 uppercase tracking-[0.3em]">Profile Details</h4>
              <DetailRow icon={<Mail />} label="Email" value={viewingTalent.email} />
              <DetailRow icon={<MapPin />} label="Location" value={viewingTalent.location} />
              <DetailRow icon={<Briefcase />} label="Total Bookings" value={viewingTalent.bookings} />
              <DetailRow icon={<Clock />} label="Member Since" value={viewingTalent.joined} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- HELPER COMPONENT ---
const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-50 transition-all">
      {React.cloneElement(icon, { size: 18 })}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-black text-slate-800">{value}</p>
    </div>
  </div>
);

export default TalentManagement;