import React from 'react';
import { Search, CalendarCheck, Sparkles, ArrowRight, ShieldCheck, Zap, User, Star, LayoutDashboard, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const HowItWorks = () => {

  const { user } = useAuth();
  const navigate = useNavigate();
  const isTalent = user?.role === "talent";

  const steps = isTalent
    ? [
      {
        id: "01",
        title: "Create Your Profile",
        desc: "Showcase your skills, portfolio, and pricing to attract high-paying clients.",
        icon: <User className="w-6 h-6" />,
        color: "text-blue-600",
        bg: "bg-blue-50"
      },
      {
        id: "02",
        title: "Receive Booking Requests",
        desc: "Clients reach out with event requests tailored specifically to your expertise.",
        icon: <CalendarCheck className="w-6 h-6" />,
        color: "text-purple-600",
        bg: "bg-purple-50"
      },
      {
        id: "03",
        title: "Earn & Build Reputation",
        desc: "Complete bookings, get paid securely, and grow your ratings to get featured.",
        icon: <Star className="w-6 h-6" />,
        color: "text-orange-600",
        bg: "bg-orange-50"
      },
    ]
    : [
      {
        id: "01",
        title: "Discover Top Talent",
        desc: "Browse thousands of vetted performers and experts. Filter by rating and location.",
        icon: <Search className="w-6 h-6" />,
        color: "text-blue-600",
        bg: "bg-blue-50"
      },
      {
        id: "02",
        title: "Secure Instant Booking",
        desc: "Communicate directly with talent and book securely through our protected gateway.",
        icon: <CalendarCheck className="w-6 h-6" />,
        color: "text-purple-600",
        bg: "bg-purple-50"
      },
      {
        id: "03",
        title: "Experience Perfection",
        desc: "Sit back as your talent arrives and delivers a world-class performance for your guests.",
        icon: <Zap className="w-6 h-6" />,
        color: "text-orange-600",
        bg: "bg-orange-50"
      },
    ];

  return (
    <section className="py-24 px-8 lg:px-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* 1. TITLE & SUBTITLE */}
        <div className="mb-20">
          <h4 className="text-[#6C63FF] font-bold tracking-[0.2em] uppercase text-sm mb-4">
            {isTalent ? "The Growth Path" : "The Process"}
          </h4>
          <h2 className="text-5xl font-black text-[#1F2937] leading-tight max-w-xl">
            {isTalent ? (
              <>Grow your talent into a <span className="text-[#6C63FF]">thriving career.</span></>
            ) : (
              <>Bringing magic to your <span className="text-[#6C63FF]">doorstep.</span></>
            )}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* 2. STEPS (WITH VERTICAL LINE ANIMATION) */}
          <div className="space-y-12 relative">
            {/* Animated Path Line */}
            <div className="absolute left-8 top-4 bottom-4 w-[2px] bg-gray-100 hidden md:block"></div>

            {steps.map((step, index) => (
              <div key={index} className="group relative flex gap-8 items-start z-10">
                {/* ICON BOX */}
                <div className={`w-16 h-16 shrink-0 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center 
                                 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-xl`}>
                  {step.icon}
                </div>

                {/* TEXT CONTENT */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-gray-300 tracking-widest uppercase">Step {step.id}</span>
                    <div className="h-[1px] w-8 bg-gray-100"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1F2937] group-hover:text-[#6C63FF] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 font-medium leading-relaxed max-w-sm">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 3. ILLUSTRATION CARD */}
          <div className="relative group">
            {/* Background Decorative Blur */}
            <div className="absolute -inset-4 bg-purple-100 rounded-[4rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>

            <div className="relative bg-[#1F2937] rounded-[3rem] p-12 text-white overflow-hidden shadow-2xl transition-transform duration-700 hover:-rotate-1">
              {/* Illustration Content */}
              <div className="relative z-10 space-y-8">
                <div className="flex gap-4">
                  <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl animate-bounce">
                    {isTalent ? <TrendingUp className="text-green-400" size={32} /> : <ShieldCheck className="text-green-400" size={32} />}
                  </div>
                  <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl delay-150 animate-bounce">
                    <Sparkles className="text-yellow-400" size={32} />
                  </div>
                </div>

                <h3 className="text-4xl font-black leading-tight">
                  {isTalent ? (
                    <>Earn more with <br /> <span className="text-[#6C63FF]">LocalGems</span> Professionals.</>
                  ) : (
                    <>Trusted by <br /> <span className="text-[#6C63FF]">5,000+</span> Event <br /> Planners.</>
                  )}
                </h3>

                <p className="text-gray-400 font-medium leading-relaxed">
                  {isTalent
                    ? "Join thousands of professionals in Ahmedabad growing their careers and increasing their monthly revenue."
                    : "Join the fastest growing network of high-quality professionals and make your next event legendary."
                  }
                </p>

                {/* 4. CTA BUTTON */}
                <button
                  onClick={() => {
                    if (isTalent) {
                      navigate("/dashboard");
                    }
                  }}
                  className="flex items-center gap-3 bg-[#6C63FF] text-white px-8 py-4 rounded-2xl font-bold 
             hover:bg-[#5a52e0] hover:shadow-2xl hover:shadow-purple-500/40 transition-all active:scale-95"
                >
                  {isTalent ? (
                    <>
                      <LayoutDashboard size={20} /> Go to Dashboard
                    </>
                  ) : (
                    <>
                       <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </div>

              {/* Decorative Vector Elements */}
              <div className="absolute top-[-20%] right-[-20%] w-80 h-80 bg-[#6C63FF] opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-[-20%] left-[-20%] w-64 h-64 bg-white opacity-5 rounded-full blur-2xl"></div>
            </div>

            {/* Floating Review Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 animate-float border border-gray-50">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">{isTalent ? "₹" : "98%"}</div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{isTalent ? "Revenue Growth" : "Success Rate"}</p>
                <p className="text-sm font-black text-[#1F2937]">{isTalent ? "Verified Earnings" : "Client Satisfaction"}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default HowItWorks;