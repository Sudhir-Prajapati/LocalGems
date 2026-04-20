const ReviewModal = ({ isOpen, onClose, onSubmit, targetName }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  if (!isOpen) return null;
  console.log("isOpen, onClose, onSubmit, targetName : ",isOpen, onClose, onSubmit, targetName);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-purple-50 rounded-3xl text-purple-600">
            <MessageSquare size={32} />
          </div>
          
          <h2 className="text-2xl font-black text-gray-900">Rate your experience</h2>
          <p className="text-gray-500">How was your event with <span className="font-bold text-gray-700">{targetName}</span>?</p>

          {/* Star Rating */}
          <div className="flex justify-center gap-2 py-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(star)}
                className="transition-transform active:scale-90"
              >
                <Star
                  size={36}
                  className={`transition-colors ${
                    (hover || rating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Comment Box */}
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a few words about the event..."
            className="w-full min-h-[120px] p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-purple-500 outline-none text-gray-700 resize-none"
          />

          <button
            onClick={() => onSubmit({ rating, comment })}
            disabled={!rating}
            className={`w-full py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all
              ${rating 
                ? 'bg-purple-600 text-white hover:shadow-lg hover:shadow-purple-200' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
          >
            Submit Review
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;