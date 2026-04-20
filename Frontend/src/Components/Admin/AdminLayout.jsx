import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard, Users, Star, CalendarCheck,
  Menu, LogOut, ChevronDown, ShieldPlus,
  X, Mail, Lock
} from 'lucide-react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import LogoImg from '../../assets/LocalGems_Logo.png';
import Api from '../../api/axios';
import { toast } from 'react-toastify';

const AdminLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [admin, setAdmin] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const [isAddAdminOpen, setIsAddAdminOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  console.log("formdata: ", formData);


  const validateForm = () => {
    let newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.password) {
      newErrors.password = "Password required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Min 8 chars";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Need capital letter";
    } else if (!/[!@#$%^&*]/.test(formData.password)) {
      newErrors.password = "Need special char";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getPageTitle = () => {

    const path = location.pathname;
    if (path === '/admin') return 'Dashboard';
    if (path.includes('users')) return 'Users';
    if (path.includes('talents')) return 'Talents';
    if (path.includes('bookings')) return 'Bookings';
    // if (path.includes('categories')) return 'Categories';
    // if (path.includes('settings')) return 'Settings';
    return 'Admin';
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Talents', path: '/admin/talents', icon: <Star size={20} /> },
    { name: 'Bookings', path: '/admin/bookings', icon: <CalendarCheck size={20} /> },
    // { name: 'Categories', path: '/admin/categories', icon: <Layers size={20} /> },
    // { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    { name: 'Staff Access', onClick: () => setIsAddAdminOpen(true), icon: <ShieldPlus size={20} />, isButton: true },
  ];

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout of the Admin Panel?")) {
      navigate('/login');
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const res = await Api.post("/admin/create-admin", formData);

      //  show backend message
      toast.success("Admin Created Successfully ✅");

      //  close modal
      setIsAddAdminOpen(false);

      //  reset form
      setFormData({ email: "", password: "" });
      setErrors({}); // clear errors

    } catch (error) {
      console.log("ERROR:", error.response?.data);

      //  show error properly
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await Api.get("/user/get-me");
        setAdmin(res.data.user);
      } catch (error) {
        console.error("Error fetching admin:", error);
      }
    };

    fetchAdmin();
  }, []);

  // console.log("admin data : ", admin);

  return (
    <div className="flex min-h-screen bg-[#F1F5F9] font-sans text-slate-900">

      {/* 🧱 LEFT SIDEBAR */}
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-24'} bg-[#0F172A] text-slate-300 transition-all duration-300 flex flex-col fixed h-full z-50 shadow-2xl`}>

        {/* BRAND LOGO SECTION */}
        <div className={`p-6 flex items-center transition-all duration-300 border-b border-slate-800/50 ${isSidebarOpen ? 'gap-4' : 'justify-center'}`}>
          <div className="relative flex-shrink-0">
            <img
              src={LogoImg}
              alt="LocalGems Logo"
              className={`${isSidebarOpen ? 'w-10 h-10' : 'w-12 h-12'} object-contain drop-shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all`}
            />
            {!isSidebarOpen && (
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-[#0F172A]"></div>
            )}
          </div>

          {isSidebarOpen && (
            <div className="animate-in fade-in slide-in-from-left-2 duration-500 overflow-hidden">
              <span className="font-black text-xl tracking-tighter text-white uppercase whitespace-nowrap">
                LocalGems
                <span className="text-blue-500 text-[10px] block font-black leading-none tracking-[0.2em] mt-0.5">CORE ADMIN</span>
              </span>
            </div>
          )}
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => (
            item.isButton ? (
              <button
                key={item.name}
                onClick={item.onClick}
                className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all text-slate-400 hover:bg-slate-800/50 hover:text-blue-400 group"
              >
                <span>{item.icon}</span>
                {isSidebarOpen && <span className="text-sm tracking-wide">{item.name}</span>}
              </button>
            ) : (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) => `
                w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold transition-all group
                ${isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/40'
                    : 'hover:bg-slate-800/50 hover:text-white text-slate-400'}
              `}
              >
                {({ isActive }) => (
                  <>
                    <span className={`${isActive ? 'text-white' : 'group-hover:text-blue-400'} transition-colors`}>
                      {item.icon}
                    </span>
                    {isSidebarOpen && <span className="text-sm tracking-wide">{item.name}</span>}

                    {/* Tooltip for collapsed mode */}
                    {!isSidebarOpen && (
                      <div className="absolute left-20 bg-slate-800 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-slate-700">
                        {item.name}
                      </div>
                    )}
                  </>
                )}
              </NavLink>
            )))}
        </nav>

        {/* LOGOUT AREA */}
        {/* <div className="p-4 border-t border-slate-800/50">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center rounded-xl px-4 py-4 text-slate-500 hover:text-red-400 hover:bg-red-400/5 font-bold transition-all group ${!isSidebarOpen && 'justify-center'}`}
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform flex-shrink-0" />
            {isSidebarOpen && <span className="text-sm ml-4">Quick Logout</span>}
          </button>
        </div> */}
      </aside>

      {/* 🛡️ RIGHT CONTENT AREA */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-24'}`}>

        {/* HEADER BAR */}
        <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-3 hover:bg-slate-100 rounded-2xl text-slate-500 transition-colors border border-slate-100 shadow-sm"
            >
              <Menu size={22} />
            </button>
            <div>
              <h2 className="font-black text-2xl text-slate-800 tracking-tight leading-none">{getPageTitle()}</h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className={`flex items-center gap-3 p-1.5 pr-4 rounded-2xl transition-all border
                  ${isProfileOpen ? 'bg-slate-50 border-slate-200 shadow-inner' : 'border-transparent hover:bg-slate-50 hover:border-slate-100'}`}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-black rounded-xl flex items-center justify-center text-white font-black text-xs shadow-lg border border-slate-700">
                  AD
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-black text-slate-900 leading-none">Super Admin</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 italic opacity-70">{admin?.email || "Loading..."}</p>
                </div>
                <ChevronDown size={14} className={`text-slate-400 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-60 bg-white rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-100 p-2.5 animate-in zoom-in-95 duration-200 origin-top-right">
                  {/* <button className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-all group">
                    <User size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors"/> My Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-all group">
                    <Settings size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors"/> System Logs
                  </button> */}
                  {/* <div className="my-2 border-t border-slate-100 mx-2" /> */}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* 🚀 DYNAMIC CONTENT */}
        <div className="p-8 max-w-[1600px] mx-auto">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Backdrop for closing profile dropdown */}
      {isProfileOpen && <div className="fixed inset-0 z-30" onClick={() => setIsProfileOpen(false)}></div>}
      {/* 🛡️ ADD ADMIN MODAL */}
      {isAddAdminOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsAddAdminOpen(false)}></div>

          <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Header */}
            <div className="bg-[#0F172A] p-8 text-white relative">
              <ShieldPlus size={40} className="text-blue-500 mb-4 opacity-50" />
              <h3 className="text-2xl font-black tracking-tight">Grant Admin Access</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Create a new system administrator</p>

              <button
                onClick={() => setIsAddAdminOpen(false)}
                className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddAdmin} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Staff Email</label>
                  <div className="mt-2 relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      required
                      type="email"
                      placeholder="admin@localgems.com"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Password</label>
                  <div className="mt-2 relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      required
                      type="password"
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Authorize Staff
              </button>
            </form>
          </div>
        </div>
      )}
    </div>

  );
};

export default AdminLayout;