import React, { useState } from 'react';
import {
  MoreVertical, Trash2, ShieldAlert, Search, Filter,
  ChevronLeft, ChevronRight, Eye, UserCheck, UserX,
  Calendar, MapPin, Mail, Shield, X, Download
} from 'lucide-react';
import { useEffect } from "react";
import Api from "../../api/axios";
import { useNavigate } from 'react-router-dom';

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [viewingUser, setViewingUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;
  const navigation = useNavigate()


  const handleSelectAll = (e) => {
    setSelectedUsers(e.target.checked ? users.map(u => u.id) : []);
  };

  const handleSelectUser = (id) => {
    setSelectedUsers(prev => prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]);
  };

  const filteredUsers = users.filter(u =>
    (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === 'All' || u.status === statusFilter)
  );

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await Api.get("/admin/users");

        const formattedUsers = res.data.data.map(u => ({
          id: u._id,
          name: u.fullName || "No Name",
          email: u.email,
          location: `${u.city || ""}, ${u.state || ""}`,
          status: u.status === "active" ? "Active" : "Inactive",
          role: u.role,
          joined: new Date(u.createdAt).toLocaleDateString(),
          userblock: u.userblock || "No",
        }));

        setUsers(formattedUsers);

      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  const handleBlockToggle = async (id) => {
    try {
      await Api.put(`/admin/users/${id}/block`);

      setUsers(prev =>
        prev.map(u => {
          if (u.id === id) {
            const isBlocked = u.userblock === "Yes";

            return {
              ...u,
              userblock: isBlocked ? "No" : "Yes",
              status: isBlocked ? "Active" : "Inactive", 
            };
          }
          return u;
        })
      );

    } catch (error) {
      console.error("Error blocking user:", error);
    }
  };

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  return (
    <div className="space-y-6 animate-in fade-in duration-700">

      {/* 🚨 1 & 2. SEARCH & FILTERS BAR */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
            {['All', 'Active', 'Inactive'].map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${statusFilter === f ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}
              >
                {f}
              </button>
            ))}
          </div>
          {/* <button className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
            <Download size={18} />
          </button> */}
        </div>
      </div>

      {/* 🚨 7. BULK ACTION ALERT */}
      {selectedUsers.length > 0 && (
        <div className="bg-blue-600 text-white px-8 py-4 rounded-2xl flex justify-between items-center animate-in slide-in-from-top-4 shadow-xl shadow-blue-200">
          <span className="font-black text-sm">{selectedUsers.length} Users Selected</span>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-black text-xs">Block Selected</button>
            <button className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-black text-xs">Delete Permanently</button>
          </div>
        </div>
      )}

      {/* MAIN TABLE CONTAINER */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">User Details</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Role & Joined</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-center">Status</th>
              <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.length > 0 ? currentUsers.map((user) => (
              <tr key={user.id} className={`hover:bg-slate-50/80 transition-colors group ${selectedUsers.includes(user.id) ? 'bg-blue-50/30' : ''}`}>
                <td className="p-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-black text-sm shadow-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-slate-800 text-sm group-hover:text-blue-600 transition-colors">{user.name}</p>
                      <p className="text-xs font-bold text-slate-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                {/*  5 & 6. ROLE & DATE COLUMNS */}
                <td className="p-6 border-b border-slate-100">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-700">{user.role}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{user.joined}</span>
                  </div>
                </td>
                {/* 8. CLICKABLE STATUS TOGGLE */}
                <td className="p-6 border-b border-slate-100 text-center">
                  <button
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all
                      ${user.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-gray-100 text-gray-500'}`}
                  >
                    {user.status}
                  </button>
                </td>
                {/*  4. IMPROVED ACTIONS */}
                <td className="p-6 border-b border-slate-100 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => setViewingUser(user)} title="View Details" className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Eye size={18} /></button>
                    <button
                      onClick={() => handleBlockToggle(user.id)}
                      title={user.userblock === "Yes" ? "Unblock User" : "Block User"}
                      className={`p-2.5 rounded-xl transition-all active:scale-90 shadow-sm border ${user.userblock === "Yes"
                        ? 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100'
                        : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-orange-600 hover:bg-orange-50'
                        }`}
                    >
                      {user.userblock === "Yes" ? <UserX size={18} strokeWidth={2.5} /> : <UserCheck size={18} strokeWidth={2} />}
                    </button>
                    {/* <button className="p-2.5 text-slate-400 hover:bg-slate-100 rounded-xl"><MoreVertical size={18} /></button> */}
                  </div>
                </td>
              </tr>
            )) : (
              /*  10. EMPTY STATE */
              <tr>
                <td colSpan="5" className="p-20 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                      <Search size={32} />
                    </div>
                    <h3 className="font-black text-slate-800 text-lg">No users found</h3>
                    <p className="text-slate-400 font-bold text-sm">Try adjusting your search or filters.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/*  3. PAGINATION */}
        <div className="p-6 bg-slate-50/50 flex justify-between items-center border-t border-slate-100">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} users</p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-1">
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-8 h-8 rounded-lg text-xs font-black ${currentPage === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-slate-100 text-slate-400 hover:bg-slate-50"
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 transition-all"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/*  9. USER DETAILS DRAWER (MODAL) */}
      {viewingUser && (
        <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setViewingUser(null)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-10 animate-in slide-in-from-right duration-500 overflow-y-auto">
            <button onClick={() => setViewingUser(null)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 rounded-2xl transition-all"><X size={20} /></button>

            <div className="flex flex-col items-center text-center mt-10">
              <div className="w-24 h-24 bg-blue-600 rounded-[2.5rem] text-white flex items-center justify-center text-3xl font-black mb-6 shadow-xl shadow-blue-100">
                {viewingUser.name.charAt(0)}
              </div>
              <h3 className="text-2xl font-black text-slate-900">{viewingUser.name}</h3>
              <p className="text-slate-400 font-bold mt-1 uppercase tracking-widest text-xs italic">{viewingUser.role}</p>
            </div>

            <div className="mt-12 space-y-6">
              <DetailRow icon={<Mail />} label="Email Address" value={viewingUser.email} />
              <DetailRow icon={<MapPin />} label="Primary Location" value={viewingUser.location} />
              <DetailRow icon={<Calendar />} label="Joined Date" value={viewingUser.joined} />
              <DetailRow icon={<Shield />} label="Account Status" value={viewingUser.status} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
      {React.cloneElement(icon, { size: 18 })}
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-black text-slate-800 mt-0.5">{value}</p>
    </div>
  </div>
);

export default UserManagement;