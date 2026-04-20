import React, { useEffect, useState } from 'react';
import { MessageSquare, SlidersHorizontal } from 'lucide-react';
import RatingSummary from './RatingSummary';
import ReviewCard from './ReviewCard';
import Api from '../../../api/axios';

const ReviewsPage = () => {
  const [filter, setFilter] = useState('Latest');

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await Api.get("/review/talent/my-reviews");
        setReviews(res.data.data);
      } catch (error) {
        console.error("Review fetch error:", error);
      }
    };

    fetchReviews();
  }, []);

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews > 0
      ? (
        reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      ).toFixed(1)
      : 0;
  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-[110px] pb-20 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">

        {/* ⭐ 1. PAGE HEADER */}
        <div className="mb-12">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Reviews & Ratings</h1>
          <p className="text-gray-500 font-bold mt-2">See what clients say about your performances</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* LEFT COLUMN: Summary & Breakdown */}
          <div className="lg:col-span-1 space-y-8">
            <RatingSummary
              average={averageRating}
              total={totalReviews}
            />
            {/* <RatingBreakdown /> */}
          </div>

          {/* RIGHT COLUMN: Filter & List */}
          <div className="lg:col-span-2 space-y-8">

            {/* 🔍 4. FILTER & SORT */}
            {/* <div className="flex items-center justify-between bg-white p-4 rounded-[2rem] border border-gray-100">
              <div className="flex gap-2">
                {['All', '5★', '4★', '3★'].map(tag => (
                  <button key={tag} className="px-5 py-2 rounded-xl text-xs font-black bg-gray-50 text-gray-500 hover:bg-purple-50 hover:text-purple-600 transition-all">{tag}</button>
                ))}
              </div>
              <button className="flex items-center gap-2 text-xs font-black text-gray-900 px-4">
                <SlidersHorizontal size={14} /> Sort: {filter}
              </button>
            </div> */}

            {/* 💬 5. REVIEWS LIST */}
            <div className="space-y-6">
              {reviews.length > 0 ? (
                reviews.map(r => (
                  <ReviewCard
                    key={r._id}
                    review={{
                      userName: r.userId?.fullName || "User",
                      rating: r.rating,
                      date: new Date(r.createdAt).toLocaleDateString(),
                      text: r.comment,
                      eventType: "Event",
                      location: r.bookingId?.eventLocation || "N/A",
                      verified: true,
                    }}
                  />
                ))
              ) : (
                /* 📭 6. EMPTY STATE */
                <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="text-gray-300" size={32} />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">No reviews yet</h3>
                  <p className="text-gray-400 font-bold">Complete your first booking to get feedback!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;