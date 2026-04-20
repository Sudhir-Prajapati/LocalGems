import LocalGemsLogo from "../assets/LocalGems_Logo.png";
import React, { useState, useRef, useEffect } from 'react';
import { User, Star, Heart, LogOut, ChevronDown, Plus, UserPen, LayoutDashboard, Globe, MessageSquare } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom'; // Import NavLink and useNavigate
import { useAuth } from "../context/AuthContext";

const UserNavbar = () => {

    const { user, logout, loading } = useAuth();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const isLoggedIn = !!user;
  const role = user?.role || "user";
  const name = user?.fullName || "User";

    if (loading) return null;

  const getInitials = (name) => {
    if (!name) return "U";
    const words = name.split(" ");
    if (words.length === 1) return words[0][0].toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  };

  const initials = user ? getInitials(user.fullName) : "U";

  // console.log("name : ", name, initials)


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  // Updated Links to match your AppRoutes.jsx paths
  const UsernavLinks = [
    { path: '/', label: 'Home' },
    { path: '/find-talent', label: 'Find Talent' },
    { path: '/my-booking', label: 'My Bookings' },
  ];

  const TalentnavLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/bookings', label: 'Booking Requests', badge: 3 },
    // { path: '/talent/opportunities', label: 'Opportunities' },
  ];

  const activeLink = role === "talent" ? TalentnavLinks : UsernavLinks;

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      await logout();   // from AuthContext
      navigate('/login');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-[74px] flex justify-between items-center px-12 
      bg-white/70 backdrop-blur-lg border-b border-white/20 
      shadow-[0_4px_30px_rgba(0,0,0,0.03)] z-[100] transition-all duration-300">

      {/* LEFT: Logo Section */}
      <div onClick={() => navigate('/')} className="flex items-center group cursor-pointer">
        <div className="relative">
          <div className="absolute inset-0 bg-purple-400 blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
          <img
            src={LocalGemsLogo}
            alt="LocalGems Logo"
            className="relative w-10 h-10 object-contain mr-3 transform group-hover:rotate-12 transition-transform duration-300"
          />
        </div>
        <span className="text-2xl font-black text-gray-900 tracking-tighter">
          Local<span className="text-purple-600">Gems</span>
        </span>
      </div>

      {/* CENTER: Navigation Links (Using NavLink for auto-highlighting) */}
      <ul className="flex space-x-10 items-center h-full">
        {activeLink.map((link) => (
          <li key={link.path} className="h-full">
            <NavLink
              to={link.path}
              className={({ isActive }) => `
                relative cursor-pointer font-semibold text-[15px] transition-all duration-300 h-full flex items-center
                ${isActive ? 'text-purple-600' : 'text-gray-500 hover:text-purple-500'}
              `}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {/* Underline appears automatically when route matches */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-purple-600 rounded-t-full shadow-[0_-4px_10px_rgba(147,51,234,0.3)]" />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* RIGHT: Action Buttons & Profile */}
      <div className="flex items-center space-x-6">

        {/* <button className="group flex items-center gap-2 bg-purple-50 text-purple-600 font-bold text-[14px] px-5 py-2.5 rounded-xl hover:bg-purple-600 hover:text-white transition-all duration-300 active:scale-95 border border-purple-100">
          <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
          Signup
        </button> */}

        {!isLoggedIn ? (
          <div className="flex items-center space-x-4">
            {/* <button onClick={() => navigate('/login')} className="text-gray-600 font-bold hover:text-purple-600 transition-colors">Login</button> */}
            <button onClick={() => navigate('/signup')} className="px-7 py-2.5 rounded-xl bg-purple-600 font-bold text-white shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all">Register</button>
          </div>
        ) : (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-3 p-1.5 pl-3 rounded-full border border-gray-100 hover:border-purple-200 hover:bg-white transition-all duration-200"
            >
              <div className="flex flex-col items-end mr-1">
                <span className="text-[13px] font-bold text-gray-900 leading-none">
                  {user ? user.fullName : "Loading..."}
                </span>
                {/* <span className="text-[11px] text-gray-500 mt-1">Organizer</span> */}
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-500 to-pink-400 flex items-center justify-center text-white font-bold border-2 border-white shadow-sm">
                {initials}
              </div>
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            {showProfileMenu && (role === "user" ? (
              <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-50 py-2 animate-in fade-in zoom-in duration-200">

                <div className="px-4 py-3 border-b border-gray-50 mb-1">
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Account Settings</p>
                </div>

                <DropdownItem onClick={() => { navigate('/my-profile'); setShowProfileMenu(false); }} icon={<User size={18} />} label="My Profile" />
                <DropdownItem onClick={() => navigate('/reviewtalent')} icon={<Star size={18} />} label="My Reviews" />
                {/* <DropdownItem icon={<Heart size={18} />} label="Saved Talent" /> */}

                <div className="h-[1px] bg-gray-50 my-2 mx-4" />

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors font-semibold text-[14px]"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>

              </div>
            ) :
              (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 py-2 overflow-hidden">
                  {/* <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-50 mb-1">
                    <p className="text-[13px] font-bold text-gray-900">Jane Doe</p>
                    <p className="text-[11px] text-purple-600 font-medium">Pro Musician</p>
                  </div> */}

                  <DropdownItem
                    icon={<Globe size={16} />}
                    label="View Public Profile"
                    onClick={() => { navigate('/profile'); setShowProfileMenu(false); }}
                  />
                  <DropdownItem
                    icon={<UserPen size={16} />}
                    label="Edit Profile"
                    onClick={() => { navigate('/edit-profile'); setShowProfileMenu(false); }}
                  />
                  <DropdownItem
                    icon={<LayoutDashboard size={16} />}
                    label="Dashboard"
                    onClick={() => { navigate('/dashboard'); setShowProfileMenu(false); }}
                  />
                  <DropdownItem
                    icon={<Star size={16} />}
                    label="Reviews"
                    onClick={() => { navigate('/reviews'); setShowProfileMenu(false); }}
                  />

                  <div className="h-[1px] bg-gray-100 my-1 mx-2" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors font-bold text-[13px]"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              ))
            }
          </div>
        )}
      </div>
    </nav>
  );
};


const DropdownItem = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center space-x-3 px-4 py-2.5 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all font-semibold text-[14px]"
  >
    <span className="text-gray-400 group-hover:text-purple-600">{icon}</span>
    <span>{label}</span>
  </button>
);

export default UserNavbar;