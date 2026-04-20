import React from 'react';
import { Star } from 'lucide-react';

const RatingSummary = ({ average = 4.8, total = 120 }) => (
  <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
    <div className="relative">
      <Star size={80} className="text-yellow-400 fill-yellow-400 animate-pulse" />
      <span className="absolute inset-0 flex items-center justify-center text-white font-black text-xl pt-1">
        {average}
      </span>
    </div>
    <div>
      <h2 className="text-5xl font-black text-gray-900">{average}</h2>
      <p className="text-gray-400 font-bold mt-1 uppercase tracking-widest text-xs">
        Based on {total} Verified Reviews
      </p>
    </div>
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        if (average >= star) {
          // full star
          return <Star key={star} size={20} className="fill-yellow-400 text-yellow-400" />;
        } else if (average >= star - 0.5) {
          // half star (optional styling)
          return <Star key={star} size={20} className="text-yellow-400 opacity-50" />;
        } else {
          // empty star
          return <Star key={star} size={20} className="text-gray-300" />;
        }
      })}
    </div>
  </div>
);

export default RatingSummary;