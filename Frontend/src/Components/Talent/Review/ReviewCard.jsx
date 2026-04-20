import React from 'react';
import { Star, MapPin, Calendar, CheckCircle2, ThumbsUp } from 'lucide-react';

const ReviewCard = ({ review }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-50 shadow-sm hover:shadow-md transition-all group">
    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
      <div className="flex gap-4">
        <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center font-black text-purple-600 text-xl">
          {review.userName.charAt(0)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-black text-gray-900">{review.userName}</h4>
            {review.verified && <CheckCircle2 size={14} className="text-blue-500" />}
          </div>
          <div className="flex gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
            ))}
          </div>
        </div>
      </div>
      <span className="text-xs font-bold text-gray-300">{review.date}</span>
    </div>

    <p className="mt-6 text-gray-600 font-medium leading-relaxed italic">
      "{review.text}"
    </p>

    <div className="mt-8 pt-6 border-t border-gray-50 flex flex-wrap gap-4 items-center justify-between">
      <div className="flex gap-3">
        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-xl text-[10px] font-black text-gray-500 uppercase tracking-wider">
          <Calendar size={12} /> {review.eventType}
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-xl text-[10px] font-black text-gray-500 uppercase tracking-wider">
          <MapPin size={12} /> {review.location}
        </span>
      </div>
      {/* <button className="flex items-center gap-2 text-xs font-black text-gray-400 hover:text-purple-600 transition-colors">
        <ThumbsUp size={14} /> Helpful?
      </button> */}
    </div>
  </div>
);

export default ReviewCard;