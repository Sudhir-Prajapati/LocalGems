import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send, Mail, Phone } from 'lucide-react';

const Footer = ({ role }) => {
  // Logic for Resources/Role-based links
  const resourceLinks = role === 'talent'
    ? [
      { name: 'Home', path: '/' },
      { name: 'Dashboard', path: '/dashboard' },
      { name: 'Booking Requests', path: '/bookings' },
      { name: 'My Profile', path: '/profile' },
      { name: 'Edit Profile', path: '/edit-profile' },
      { name: 'Reviews', path: '/reviews' },
    ]
    : [
      { name: 'Home', path: '/' },
      { name: 'Find Talent', path: '/find-talent' },
      { name: 'My Booking', path: '/my-booking' },
      { name: 'Profile', path: '/my-profile' },
      { name: 'All Review', path: '/reviewtalent' },
    ];

  return (
    <footer className="bg-[#0F172A] pt-24 pb-12 px-8 md:px-16 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION: GRID ALIGNMENT FIXED */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-20 items-start">

          {/* COLUMN 1: BRAND & CONTACT (Left Aligned) */}
          <div className="space-y-8 max-w-sm">
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-white tracking-tighter">
                Local<span className="text-[#6C63FF]">Gems</span>
              </h2>
              <p className="text-gray-400 leading-relaxed font-medium">
                The leading marketplace for local talent. We connect extraordinary performers
                with world-class events, one gig at a time.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#6C63FF] transition-colors cursor-pointer w-fit">
                <Mail size={18} />
                <span className="text-sm font-medium">hello@localgems.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 hover:text-[#6C63FF] transition-colors cursor-pointer w-fit">
                <Phone size={18} />
                <span className="text-sm font-medium">+1 (555) 000-1234</span>
              </div>
            </div>

            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#6C63FF] hover:border-[#6C63FF] hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white" />
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: ROLE-BASED RESOURCES (Center Aligned) */}
          <div className="lg:justify-self-center">
            <h4 className="text-lg font-bold mb-8 text-white relative inline-block">
              {role === 'talent' ? 'Talent Menu' : 'Resources'}
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#6C63FF] rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-white hover:translate-x-2 transition-all cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: NEWSLETTER (Right Aligned) */}
          <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 relative overflow-hidden group lg:justify-self-end w-full max-w-sm">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#6C63FF] opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity"></div>

            <h4 className="text-lg font-bold mb-4 text-white">Weekly Gems</h4>
            <p className="text-gray-400 mb-6 text-sm font-medium">Get the latest trends and top talent directly in your inbox.</p>

            <div className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-sm outline-none focus:border-[#6C63FF] focus:bg-white/10 transition-all text-white"
                />
              </div>
              <button className="w-full bg-[#6C63FF] py-4 rounded-xl font-bold text-sm hover:bg-[#5a52e0] shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-2 active:scale-95">
                Subscribe <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium text-gray-500">
          <p>© 2026 <span className="text-gray-300">LocalGems</span>. All rights reserved.</p>

          <div className="flex flex-wrap justify-center gap-8">
            {['Privacy Policy', 'Terms of Service'].map((policy) => (
              <span key={policy} className="hover:text-white cursor-pointer transition-colors relative group">
                {policy}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-600 transition-all group-hover:w-full"></span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;