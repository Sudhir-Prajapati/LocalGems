// import React, { useState } from 'react';
// import FiltersBar from './FiltersBar';
// import RequestTabs from './RequestTabs';
// import RequestCard from './RequestCard';
// import RequestDetailsModal from './RequestDetailsModal';
// import { useEffect } from "react";
// import Api from "../../../api/axios";
// import { Star, X, MessageSquare, Search } from 'lucide-react';

// const BookingRequestsPage = () => {
//   const [activeTab, setActiveTab] = useState('Pending');
//   const [selectedRequest, setSelectedRequest] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
//   const [ratingTarget, setRatingTarget] = useState(null);

//   const [allRequests, setAllRequests] = useState([]);

//   const filteredRequests = allRequests.filter(req =>
//     req.status === activeTab &&
//     req.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // console.log("FIlter request : ",filteredRequests)

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const res = await Api.get("/booking/talent-bookings");

//         const formatted = res.data.data.map(b => ({
//           id: b._id,
//           name: b.userId?.fullName || "Unknown",
//           type: "Event",
//           date: b.date,
//           time: `${b.startTime} - ${b.endTime}`,
//           location: b.eventLocation,
//           budget: b.totalPrice,
//           status: formatStatus(b.status),
//           clientNote: b.message
//         }));

//         setAllRequests(formatted);

//       } catch (error) {
//         console.error("Error fetching bookings:", error);
//       }
//     };

//     fetchBookings();
//   }, []);

//   const formatStatus = (status) => {
//     switch (status) {
//       case "pending": return "Pending";
//       case "confirmed": return "Accepted";
//       case "rejected": return "Rejected";
//       case "cancelled": return "Completed";
//       default: return status;
//     }
//   };

//   const handleAccept = async (id) => {
//     try {
//       await Api.put(`/booking/accept/${id}`);
//       updateStatus(id, "Accepted");
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleReject = async (id) => {
//     try {
//       await Api.put(`/booking/reject/${id}`);
//       updateStatus(id, "Rejected");
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const updateStatus = (id, newStatus) => {
//     setAllRequests(prev =>
//       prev.map(req =>
//         req.id === id ? { ...req, status: newStatus } : req
//       )
//     );
//   };

//   const handleOpenRating = (request) => {
//     setRatingTarget(request);
//     setIsRatingModalOpen(true);
//   };
//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pt-[100px] pb-20 px-8 lg:px-12">
//       <div className="max-w-6xl mx-auto space-y-8">

//         {/* 👋 1. PAGE HEADER */}
//         <header>
//           <h1 className="text-4xl font-black text-gray-900 tracking-tight">Booking Requests</h1>
//           <p className="text-gray-500 font-medium mt-2 text-lg">
//             Manage incoming booking requests from your clients
//           </p>
//         </header>

//         {/* 🔍 2. SEARCH + FILTERS */}
//         {/* <FiltersBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} /> */}

//         {/* 📂 3. STATUS TABS */}
//         <RequestTabs activeTab={activeTab} setActiveTab={setActiveTab} counts={{
//           Pending: allRequests.filter(r => r.status === 'Pending').length,
//           Accepted: allRequests.filter(r => r.status === 'Accepted').length,
//           Rejected: allRequests.filter(r => r.status === 'Rejected').length,
//           Completed: allRequests.filter(r => r.status === 'Completed').length
//         }} />

//         {/* 📄 4. REQUEST CARDS LIST */}
//         <div className="space-y-4">
//           {filteredRequests.length > 0 ? (
//             filteredRequests.map((req) => (
//               <RequestCard
//                 key={req.id}
//                 request={req}
//                 onView={() => setSelectedRequest(req)}
//                 onAccept={() => handleAccept(req.id)}
//                 onReject={() => handleReject(req.id)}
//               />
//             ))
//           ) : (
//             <EmptyState activeTab={activeTab} />
//           )}
//         </div>
//       </div>

//       {/* 📄 5. VIEW DETAILS MODAL */}
//       {selectedRequest && (
//         <RequestDetailsModal
//           request={selectedRequest}
//           onClose={() => setSelectedRequest(null)}
//         />
//       )}
//       {
//         isRatingModalOpen && (
//           <RatingModal
//             request={ratingTarget}
//             onClose={() => setIsRatingModalOpen(false)}
//             onSubmit={(data) => {
//               console.log("Rating Submitted:", data);
//               setIsRatingModalOpen(false);
//               // Here you would call your Api.post("/rating", data)
//             }}
//           />
//         )
//       }
//     </div>
//   );


// };

// const EmptyState = ({ activeTab }) => (
//   <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
//     <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
//       <Search size={40} />
//     </div>
//     <h3 className="text-xl font-bold text-gray-900">No {activeTab} requests yet</h3>
//     <p className="text-gray-500 mt-1">When clients book you, they will appear here.</p>
//     {/* <button className="mt-6 px-8 py-3 bg-purple-600 text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-purple-200 transition-all">
//       Explore Opportunities
//   </button> */}
//   </div>
// );


// const RatingModal = ({ request, onClose, onSubmit }) => {
//   const [rating, setRating] = useState(0);
//   const [hover, setHover] = useState(0);
//   const [comment, setComment] = useState("");

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
//       <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

//         {/* Header with Gradient */}
//         <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 text-white relative">
//           <button onClick={onClose} className="absolute top-6 right-6 hover:rotate-90 transition-transform">
//             <X size={24} />
//           </button>
//           <h2 className="text-2xl font-black">Rate Your Experience</h2>
//           <p className="opacity-80 font-medium">How was your session with {request.name}?</p>
//         </div>

//         <div className="p-8 space-y-8">
//           {/* Star Rating Selection */}
//           <div className="flex flex-col items-center space-y-3">
//             <div className="flex gap-2">
//               {[1, 2, 3, 4, 5].map((star) => (
//                 <button
//                   key={star}
//                   onClick={() => setRating(star)}
//                   onMouseEnter={() => setHover(star)}
//                   onMouseLeave={() => setHover(0)}
//                   className="transition-transform active:scale-90"
//                 >
//                   <Star
//                     size={42}
//                     fill={(hover || rating) >= star ? "#9333ea" : "transparent"}
//                     stroke={(hover || rating) >= star ? "#9333ea" : "#D1D5DB"}
//                     className="transition-colors duration-200"
//                   />
//                 </button>
//               ))}
//             </div>
//             <span className="text-sm font-bold text-purple-600 uppercase tracking-widest">
//               {rating === 5 ? "Excellent!" : rating === 4 ? "Great" : rating === 3 ? "Good" : rating > 0 ? "Okay" : "Select Stars"}
//             </span>
//           </div>

//           {/* Comment Area */}
//           <div className="space-y-2">
//             <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
//               <MessageSquare size={16} /> Write a Review
//             </label>
//             <textarea
//               className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all resize-none h-32 text-gray-700"
//               placeholder="Tell us more about the performance..."
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//             />
//           </div>

//           {/* Action Buttons */}
//           <div className="flex gap-4">
//             <button
//               onClick={onClose}
//               className="flex-1 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={() => onSubmit({ rating, comment, requestId: request.id })}
//               disabled={rating === 0}
//               className={`flex-1 py-4 rounded-2xl font-bold text-white shadow-lg transition-all 
//                 ${rating > 0
//                   ? "bg-purple-600 hover:bg-purple-700 hover:shadow-purple-200 translate-y-0 active:translate-y-1"
//                   : "bg-gray-300 cursor-not-allowed"}`}
//             >
//               Submit Review
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingRequestsPage;

import React, { useState, useEffect, useMemo } from 'react';
import Api from "../../../api/axios";
import { Star, X, MessageSquare, Search, Eye, Calendar, Clock, MapPin, IndianRupee, Check } from 'lucide-react';
import RequestTabs from './RequestTabs';
import RequestCard from './RequestCard';
import RequestDetailsModal from './RequestDetailsModal';

const BookingRequestsPage = () => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [allRequests, setAllRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to standardize status strings
  const formatStatus = (status) => {
    const s = status?.toLowerCase();
    if (s === "pending") return "Pending";
    if (s === "confirmed" || s === "accepted") return "Accepted";
    if (s === "rejected") return "Rejected";
    if (s === "cancelled" || s === "completed") return "Completed";
    return "Pending";
  };

  // Memoized filtered requests to prevent unnecessary re-renders
  const filteredRequests = useMemo(() => {
    return allRequests.filter(req => {
      const isTabMatch = req.status.toLowerCase() === activeTab.toLowerCase();
      const isSearchMatch = req.name.toLowerCase().includes(searchQuery.toLowerCase());
      return isTabMatch && isSearchMatch;
    });
  }, [allRequests, activeTab, searchQuery]);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        // NOTE: Ensure this endpoint matches your role (Talent vs User)
        const res = await Api.get("/booking/talent-bookings");
        console.log("API Response received:", res.data);

        const rawData = res.data?.data || res.data || [];
        
        const formatted = rawData.map(b => ({
          id: b._id,
          name: b.userId?.fullName || b.talentId?.name || "Unknown",
          type: "Booking Request",
          date: b.date || "No Date",
          time: b.startTime && b.endTime ? `${b.startTime} - ${b.endTime}` : "TBD",
          location: b.eventLocation || "Remote/Not specified",
          budget: b.totalPrice || 0,
          status: formatStatus(b.status),
          clientNote: b.message || ""
        }));
        
        setAllRequests(formatted);
      } catch (error) {
        console.error("Fetch Error Details:", error.response || error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleAccept = async (id) => {
    try {
      await Api.put(`/booking/accept/${id}`);
      setAllRequests(prev => prev.map(r => r.id === id ? {...r, status: 'Accepted'} : r));
    } catch (error) { console.error("Accept Error:", error); }
  };

  const handleReject = async (id) => {
    try {
      await Api.put(`/booking/reject/${id}`);
      setAllRequests(prev => prev.map(r => r.id === id ? {...r, status: 'Rejected'} : r));
    } catch (error) { console.error("Reject Error:", error); }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-[100px] pb-20 px-8 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Booking Requests</h1>
          <p className="text-gray-500 font-medium mt-2 text-lg">Manage incoming booking requests from your clients</p>
        </header>

        <RequestTabs 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          counts={{
            Pending: allRequests.filter(r => r.status === 'Pending').length,
            Accepted: allRequests.filter(r => r.status === 'Accepted').length,
            Rejected: allRequests.filter(r => r.status === 'Rejected').length,
            Completed: allRequests.filter(r => r.status === 'Completed').length
          }} 
        />

        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-20 font-bold text-gray-400">Loading bookings...</div>
          ) : filteredRequests.length > 0 ? (
            filteredRequests.map((req) => (
              <RequestCard
                key={req.id}
                request={req}
                onView={() => setSelectedRequest(req)}
                onAccept={() => handleAccept(req.id)}
                onReject={() => handleReject(req.id)}
                onRate={(r) => { setRatingTarget(r); setIsRatingModalOpen(true); }}
              />
            ))
          ) : (
            <EmptyState activeTab={activeTab} />
          )}
        </div>
      </div>

      {selectedRequest && (
        <RequestDetailsModal request={selectedRequest} onClose={() => setSelectedRequest(null)} />
      )}
      
    </div>
  );
};

const EmptyState = ({ activeTab }) => (
  <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
      <Search size={40} />
    </div>
    <h3 className="text-xl font-bold text-gray-900">No {activeTab} requests yet</h3>
    <p className="text-gray-500 mt-1">Items in this category will appear here.</p>
  </div>
);



export default BookingRequestsPage;