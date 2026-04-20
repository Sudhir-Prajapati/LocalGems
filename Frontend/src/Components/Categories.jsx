import React from 'react';
import {  Music, Palette, UserRound, Theater , Mic, Highlighter,
  ArrowRight, UserPen, CalendarDays, Wallet, Clock, 
  ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Categories = () => {

  const { user } = useAuth();
  const navigate = useNavigate();
  const role = user?.role;

  const categories = [
    // From Stage & Performance
    { 
      name: 'Standup Comedian', 
      icon: <Theater />, 
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=400',
      // count: '40+ Artists',
      filter: 'Standup Comedian'
    },
    { 
      name: 'Magician', 
      icon: <Sparkles />, 
      image: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=400',
      // count: '25+ Artists',
      filter: 'Magician / Illusionist'
    },
    // From Music & Audio
    { 
      name: 'Singer / Vocalist', 
      icon: <Mic />, 
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400',
      // count: '150+ Artists',
      filter: 'Singer / Vocalist'
    },
    { 
      name: 'DJ / Music Producer', 
      icon: <Music />, 
      image: 'https://images.openai.com/static-rsc-4/W2iIsno1v95SIe-e4QCKo77OjXhJGX1Fzfr2pAgjFWIQuOehE1_k8Gm7qPAzL3-98YT5ndtiFnJr9WuvXbxccDfHYwCjuA96bV-K_0LdGV801rhqdY_EcgBSJTqkA16IGPZmYP1gXBv2mSnYrO-qZ58QDRyE0oEFZnSEMWhZjr6dlqrRPPETQWAnEaJx3K3m?purpose=fullsize',
      // count: '60+ Artists',
      filter: 'DJ / Music Producer'
    },
    // From Dance & Movement
    { 
      name: 'Solo Dancer', 
      icon: <UserRound />, 
      image: 'https://images.openai.com/static-rsc-4/36U_nILhvsVbR1G9PmsD6pOfhLbKKJ_NHjPAbwSzGq530Y5mwqDfAZwJi1maDEBBnRbVPyZdqIqzziSASFXz8t4qOOsLJet0Z3MzgXykjFA-x2VUHVA3nvSAlmspYu5NfAL3xFfX3KyTctaJLfKQlWY1VBUiuK-ZBv6FlLOlJk3AU69YianhdL7ox_sTW5JM?purpose=fullsize',
      // count: '80+ Artists',
      filter: 'Solo Dancer'
    },
    { 
      name: 'Choreographer', 
      icon: <Highlighter />, 
      image: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&q=80&w=400',
      // count: '35+ Pros',
      filter: 'Choreographer'
    },
    // From Live Visual Art
    { 
      name: 'Wedding Painter', 
      icon: <Palette />, 
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400',
      // count: '15+ Artists',
      filter: 'Live Wedding Painter'
    },
  ];

  const talentActions = [
    { 
      title: 'Edit Profile', 
      desc: 'Update bio & portfolio', 
      icon: <UserPen />, 
      path: '/edit-profile',
      color: 'from-purple-500 to-indigo-600'
    },
    { 
      title: 'View Bookings', 
      desc: 'Check your schedule', 
      icon: <CalendarDays />, 
      path: '/bookings',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Check Earnings', 
      desc: 'Track your income', 
      icon: <Wallet />, 
      path: '/dashboard',
      color: 'from-pink-500 to-rose-500'
    },
    // { 
    //   title: 'Availability', 
    //   desc: 'Manage work hours', 
    //   icon: <Clock />, 
    //   path: '/availability',
    //   color: 'from-orange-500 to-amber-500'
    // },
  ];
  
  if (role === 'talent') {
    return (
      <section className="py-24 bg-white overflow-hidden">
        <div className="px-16 mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-purple-600" size={20} />
            <span className="text-purple-600 font-bold uppercase tracking-widest text-xs">Manage Business</span>
          </div>
          <h2 className="text-5xl font-black text-gray-900 tracking-tight">
            Quick <span className="text-purple-600">Actions</span>
          </h2>
        </div>

        {/* Updated Grid Container */}
        <div className="max-w-7xl mx-auto px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {talentActions.map((action, index) => (
              <div
                key={index}
                onClick={() => navigate(action.path)}
                className="group relative p-8 rounded-[32px] bg-white border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-purple-100 overflow-hidden"
              >
                {/* Animated Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.color} text-white flex items-center justify-center mb-6 shadow-lg shadow-purple-100 group-hover:scale-110 transition-transform duration-500`}>
                  {React.cloneElement(action.icon, { size: 28 })}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-gray-500 font-medium mb-6">{action.desc}</p>
                
                <div className="flex items-center text-purple-600 font-bold text-sm gap-2">
                  Launch <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );  
  }

  return (
    <section className="py-24 bg-[#fcfaff] overflow-hidden">
      {/* HEADER SECTION */}
      <div className="px-16 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Explore by <span className="text-purple-600">Category</span>
          </h2>
          <p className="text-gray-500 font-medium text-lg">
            Find the perfect professional for your special event.
          </p>
        </div>
        {/* <button className="group flex items-center gap-2 text-purple-600 font-bold hover:gap-4 transition-all">
          View All <ArrowRight size={20} />
        </button> */}
      </div>

      {/* HORIZONTAL SCROLL */}
      <div className="flex overflow-x-auto gap-8 px-16 pb-12 pt-4 no-scrollbar scroll-smooth">
        {categories.map((cat, index) => (
          <div
            key={index}
            onClick={() => navigate(`/find-talent?skill=${encodeURIComponent(cat.filter)}`)}
            className="group relative flex-shrink-0 w-[300px] h-[400px] rounded-[32px] overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:-translate-y-4"
          >
            {/* BACKGROUND IMAGE */}
            <img 
              src={cat.image} 
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* DARK OVERLAY (Always visible but gets darker on hover) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

            {/* CONTENT CONTAINER */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
              {/* ICON (Glass Effect) */}
              <div className="mb-4 p-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl text-white transition-all duration-500 group-hover:bg-purple-600 group-hover:border-purple-500">
                {React.cloneElement(cat.icon, { size: 28 })}
              </div>

              {/* TEXT CONTENT */}
              <h3 className="text-3xl font-bold text-white mb-1 tracking-tight">
                {cat.name}
              </h3>
              <p className="text-gray-300 font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                {cat.count}
              </p>

              {/* BOTTOM LINE INDICATOR */}
              <div className="w-0 h-1 bg-purple-500 mt-4 rounded-full group-hover:w-full transition-all duration-700" />
            </div>
          </div>
        ))}
        {/* RIGHT SPACER */}
        <div className="flex-shrink-0 w-16" />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
};

export default Categories;

