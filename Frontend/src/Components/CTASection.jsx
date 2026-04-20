import React from 'react';
import { Rocket, ArrowRight, CheckCircle2 , TrendingUp, Zap, Star} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CTASection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isTalent = user?.role === "talent";

  const content = isTalent 
    ? {
        headline: (
          <>
            Get More Bookings & <br className="hidden md:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400">
              Grow Faster 
            </span>
          </>
        ),
        subtext: "Optimize your profile, increase visibility, and attract more high-value clients on LocalGems.",
        buttonText: "Go to Dashboard",
        buttonPath: "/dashboard",
        icon: <TrendingUp className="w-10 h-10 text-white animate-pulse" />,
        trustSignals: ["Daily Analytics", "Priority Support", "Fast Payments"]
      }
    : {
        headline: (
          <>
            Turn Your Talent Into <br className="hidden md:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400">
              Opportunities
            </span>
          </>
        ),
        subtext: "Join thousands of professionals growing their careers with LocalGems. Your next big opportunity is just a click away.",
        buttonText: "Join Now",
        buttonPath: "/signup",
        icon: <Rocket className="w-10 h-10 text-white animate-pulse" />,
        trustSignals: ["Free to join", "Verified profiles", "Secure bookings"]
      };

  return (
    // <section className="px-8 md:px-16 py-24 bg-white">
    //   <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#6C63FF] via-[#8077FF] to-[#9333EA] py-24 text-center shadow-[0_20px_50px_rgba(108,99,255,0.3)]">
        
    //     {/* DESIGNER BACKGROUND BLOBS */}
    //     <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px]"></div>
    //     <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[500px] h-[500px] bg-black/20 rounded-full blur-[100px]"></div>

    //     <div className="relative z-10 max-w-4xl mx-auto px-6">
          
    //       {/* FLOATING ICON BADGE */}
    //       <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] mb-10 shadow-2xl">
    //         <Rocket className="w-10 h-10 text-white animate-pulse" />
    //       </div>

    //       {/* HEADLINE */}
    //       <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight">
    //         Turn Your Talent Into <br className="hidden md:block" /> 
    //         <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400">
    //           Opportunities
    //         </span>
    //       </h2>
          
    //       {/* SUBTEXT */}
    //       <p className="text-purple-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed opacity-90">
    //         Join thousands of professionals growing their careers with <span className="text-white font-bold">LocalGems</span>. Your next big opportunity is just a click away.
    //       </p>

    //       {/* MAIN CTA BUTTON */}
    //       <div className="flex flex-col items-center gap-8">
    //         <button className="group relative flex items-center gap-3 bg-white text-[#6C63FF] px-12 py-5 rounded-2xl font-black text-xl shadow-[0_15px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-1 active:scale-95 transition-all duration-300">
    //           Join Now 
    //           <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
    //         </button>

    //         {/* TRUST SIGNALS WITH ICONS */}
    //         <div className="flex flex-wrap justify-center gap-6 md:gap-10">
    //           {[
    //             "Free to join",
    //             "Verified profiles",
    //             "Secure bookings"
    //           ].map((text, i) => (
    //             <div key={i} className="flex items-center gap-2 text-white/90 font-semibold text-sm md:text-base">
    //               <CheckCircle2 size={18} className="text-yellow-300" />
    //               {text}
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section className="px-8 md:px-16 py-24 bg-white">
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#6C63FF] via-[#8077FF] to-[#9333EA] py-24 text-center shadow-[0_20px_50px_rgba(108,99,255,0.3)]">
        
        {/* DESIGNER BACKGROUND BLOBS */}
        <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[500px] h-[500px] bg-black/20 rounded-full blur-[100px]"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          
          {/* FLOATING ICON BADGE */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] mb-10 shadow-2xl">
            {content.icon}
          </div>

          {/* HEADLINE */}
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight">
            {content.headline}
          </h2>
          
          {/* SUBTEXT */}
          <p className="text-purple-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed opacity-90">
            {content.subtext}
          </p>

          {/* MAIN CTA BUTTON */}
          <div className="flex flex-col items-center gap-8">
            {/* <button 
              onClick={() => navigate(content.buttonPath)}
              className="group relative flex items-center gap-3 bg-white text-[#6C63FF] px-12 py-5 rounded-2xl font-black text-xl shadow-[0_15px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-1 active:scale-95 transition-all duration-300"
            >
              {content.buttonText} 
              <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
            </button> */}

            {/* TRUST SIGNALS */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {content.trustSignals.map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-white/90 font-semibold text-sm md:text-base">
                  <CheckCircle2 size={18} className="text-yellow-300" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;