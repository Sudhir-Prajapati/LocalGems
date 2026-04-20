// import LocalGemsLogo from "../assets/LocalGems_Logo.png";
// import React, { useState, useRef, useEffect } from 'react';
// import { NavLink, useLocation, useNavigate } from 'react-router-dom'; // Added routing imports
// import { 
//   UserPen, Star, LogOut, ChevronDown, 
//   LayoutDashboard, Globe, MessageSquare 
// } from 'lucide-react';

// const TalentNavbar = () => {
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [isAvailable, setIsAvailable] = useState(true);
//   const dropdownRef = useRef(null);
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Close dropdown on click outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowProfileMenu(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const navLinks = [
//     { path: '/', label: 'Home' },
//     { path: '/dashboard', label: 'Dashboard' },
//     { path: '/bookings', label: 'Booking Requests', badge: 3 },
//     // { path: '/talent/opportunities', label: 'Opportunities' },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 right-0 h-[74px] flex justify-between items-center px-12 
//       bg-white/80 backdrop-blur-xl border-b border-gray-100 
//       shadow-[0_2px_15px_rgba(0,0,0,0.02)] z-[100]">
      
//       {/* LEFT: Logo Section */}
//       <div 
//         className="flex items-center group cursor-pointer" 
//         onClick={() => navigate('/')}
//       >
//         <div className="relative">
//           <div className="absolute inset-0 bg-purple-400 blur-xl opacity-0 group-hover:opacity-20 transition-opacity" />
//           <img
//             src={LocalGemsLogo}
//             alt="LocalGems Logo"
//             className="relative w-9 h-9 object-contain mr-3 transform group-hover:scale-110 transition-transform duration-300"
//           />
//         </div>
//         <span className="text-xl font-black text-gray-900 tracking-tighter">
//           Local<span className="text-purple-600">Gems</span>
//           <span className="ml-2 text-[9px] uppercase tracking-widest text-purple-500 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
//             Talent
//           </span>
//         </span>
//       </div>

//       {/* CENTER: Navigation Links */}
//       <ul className="flex space-x-8 items-center h-full">
//         {navLinks.map((link) => (
//           <li key={link.path} className="h-full">
//             <NavLink
//               to={link.path}
//               className={({ isActive }) => `
//                 relative h-full flex items-center gap-2 px-1 font-bold text-[14px] transition-all duration-300
//                 ${isActive ? 'text-purple-600' : 'text-gray-500 hover:text-gray-900'}
//               `}
//             >
//               {({ isActive }) => (
//                 <>
//                   {link.label}
                  
//                   {link.badge && (
//                     <span className="flex items-center justify-center h-5 w-5 bg-purple-600 text-white text-[10px] font-black rounded-full shadow-lg shadow-purple-200">
//                       {link.badge}
//                     </span>
//                   )}

//                   {/* Underline Animation */}
//                   {isActive && (
//                     <span className="absolute bottom-0 left-0 w-full h-[3px] bg-purple-600 rounded-t-full" />
//                   )}
//                 </>
//               )}
//             </NavLink>
//           </li>
//         ))}
//       </ul>

//       {/* RIGHT: Status & Profile */}
//       <div className="flex items-center space-x-5">
//         <button 
//           onClick={() => setIsAvailable(!isAvailable)}
//           className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 font-bold text-[12px] 
//             ${isAvailable 
//               ? 'bg-green-50 border-green-100 text-green-600' 
//               : 'bg-gray-50 border-gray-100 text-gray-500'}`}
//         >
//           <div className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
//           {isAvailable ? 'Online' : 'Offline'}
//         </button>

//         <div className="h-6 w-[1px] bg-gray-200" />

//         <div className="relative" ref={dropdownRef}>
//           <button 
//             onClick={() => setShowProfileMenu(!showProfileMenu)}
//             className="flex items-center space-x-2 p-1 pr-3 rounded-full hover:bg-gray-50 transition-all duration-200"
//           >
//             <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white font-bold border-2 border-white shadow-sm">
//               JD
//             </div>
//             <ChevronDown size={14} className={`text-gray-400 transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} />
//           </button>

//           {/* Dropdown Menu */}
//           {showProfileMenu && (
//             <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 py-2 overflow-hidden">
//               <div className="px-4 py-3 bg-gray-50/50 border-b border-gray-50 mb-1">
//                 <p className="text-[13px] font-bold text-gray-900">Jane Doe</p>
//                 <p className="text-[11px] text-purple-600 font-medium">Pro Musician</p>
//               </div>
              
//               <TalentDropdownItem 
//                 icon={<Globe size={16}/>} 
//                 label="View Public Profile" 
//                 onClick={() => {navigate('/profile'); setShowProfileMenu(false);}}
//               />
//               <TalentDropdownItem 
//                 icon={<UserPen size={16}/>} 
//                 label="Edit Profile" 
//                 onClick={() => {navigate('/edit-profile'); setShowProfileMenu(false);}}
//               />
//               <TalentDropdownItem 
//                 icon={<LayoutDashboard size={16}/>} 
//                 label="Dashboard" 
//                 onClick={() => {navigate('/dashboard'); setShowProfileMenu(false);}}
//               />
//               <TalentDropdownItem 
//                 icon={<Star size={16}/>} 
//                 label="Reviews" 
//                 onClick={() => {navigate('/reviews'); setShowProfileMenu(false);}}
//               />
              
//               <div className="h-[1px] bg-gray-100 my-1 mx-2" />
              
//               <button 
//                 onClick={() => console.log("Logout Logic")}
//                 className="w-full flex items-center space-x-3 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors font-bold text-[13px]"
//               >
//                 <LogOut size={16} />
//                 <span>Logout</span>
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// const TalentDropdownItem = ({ icon, label, onClick }) => (
//   <button 
//     onClick={onClick}
//     className="w-full flex items-center space-x-3 px-4 py-2 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all font-semibold text-[13px]"
//   >
//     <span className="opacity-70">{icon}</span>
//     <span>{label}</span>
//   </button>
// );

// export default TalentNavbar;