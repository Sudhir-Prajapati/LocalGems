import React from 'react';
import { Mic, Camera, Palette, User, Star, MapPin, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const FloatingTag = ({ Icon, text, className, delay = "0s", colorClass = "text-purple-600" }) => (
  <div
    style={{ animationDelay: delay }}
    className={`absolute z-20 flex items-center gap-3 
      bg-white/60 backdrop-blur-xl 
      pl-2 pr-5 py-2 rounded-2xl 
      shadow-[0_8px_32px_rgba(0,0,0,0.08)] 
      border border-white/40 
      transition-all duration-500 hover:scale-110 hover:bg-white/80
      animate-float ${className}`}
  >
    <div className={`p-2 rounded-xl bg-white shadow-sm ${colorClass}`}>
      <Icon size={20} strokeWidth={2.5} />
    </div>
    <span className="font-bold text-gray-800 tracking-tight whitespace-nowrap">{text}</span>
  </div>
);

const Hero = () => {

  const navigate = useNavigate();

  const { user } = useAuth();
  const role = user?.role;

  // console.log("Role is the : ",role);
  

  return (
    <section className="min-h-screen w-full px-16 pt-24 pb-12 grid grid-cols-2 items-center bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden relative">

      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[150px]" />

      {/* LEFT SIDE: Text Content */}
      <div className="relative z-10 flex flex-col space-y-12">
        <div className="space-y-6">
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/50 border border-purple-200 text-purple-700 text-sm font-bold tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
            </span>
            NOW LIVE IN 20+ CITIES
          </div> */}
          {role === "user" ?
            <>
              <h1 className="text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
                Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Local Talent</span> <br />
                Near You
              </h1>
              <p className="text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
                Book top-rated singers, photographers, and performers for your next big moment. Reliable, local, and professional.
              </p>
            </>
            :
            <>
              <h1 className="text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
                Turn  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">Your Talent  </span> <br />
                Into Income
              </h1>
              <p className="text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
                Get discovered, receive bookings, and grow your career with LocalGems.
              </p>
            </>}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-5">
          {role === "user" ?
            <>
              <button
              onClick={() => navigate("/find-talent")}
              className="bg-purple-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-purple-200 hover:bg-purple-700 hover:-translate-y-1 transition-all duration-50">
                Explore Talent
              </button>
              {/* <button className="bg-white text-gray-800 border-2 border-gray-100 px-10 py-4 rounded-2xl font-bold text-lg hover:border-purple-200 hover:shadow-md duration-300 hover:text-purple-500 transition-all">
            Post Event
          </button> */}
            </> :
          <>
              <button
              onClick={() => navigate("/dashboard")}
              className="bg-purple-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-purple-200 hover:bg-purple-700 hover:-translate-y-1 transition-all duration-50">
                View Dashbord
              </button>
              {/* <button className="bg-white text-gray-800 border-2 border-gray-100 px-10 py-4 rounded-2xl font-bold text-lg hover:border-purple-200 hover:shadow-md duration-300 hover:text-purple-500 transition-all">
            Post Event
          </button> */}
            </>}

        </div>

        {/* --- ⚡ REFINED STATS SECTION --- */}
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 leading-none">500+</p>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-tighter">Artists</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 leading-none">20+</p>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-tighter">Cities</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-2xl text-orange-500">
              <Star size={24} />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900 leading-none">4.8</p>
              <p className="text-sm font-medium text-gray-400 uppercase tracking-tighter">Rating</p>
            </div>
          </div>
        </div>
        {/* Optional Social Proof / Trust Badges */}
        {/* <div className="pt-4 flex items-center space-x-2 text-sm text-gray-400 font-medium">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white" />
            ))}
          </div>
          <span>Joined by 500+ local artists this month</span>
        </div> */}
      </div>



      {/* RIGHT SIDE: Illustration with Refined Glass Tags */}
      <div className="relative flex justify-center items-center">
        {/* Floating Glass Tags with Icons */}
        <FloatingTag Icon={Mic} text="Singer" className="top-10 left-5" delay="0s" colorClass="text-purple-600" />
        <FloatingTag Icon={Camera} text="Photographer" className="top-24 -right-5" delay="0.5s" colorClass="text-blue-500" />
        <FloatingTag Icon={User} text="Dancer" className="bottom-32 -left-14" delay="1.2s" colorClass="text-pink-500" />
        <FloatingTag Icon={Palette} text="Artist" className="bottom-12 right-12" delay="0.8s" colorClass="text-orange-500" />

        {/* Main Illustration */}
        <div className="relative z-10">
          <div className="absolute inset-0 bg-purple-200/20 rounded-full blur-[80px]" />
          <img
            src="https://illustrations.popsy.co/purple/creative-work.svg"
            alt="Local Talent"
            className="relative z-10 w-full max-w-lg drop-shadow-[0_32px_64px_rgba(0,0,0,0.08)]"
          />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default Hero;  