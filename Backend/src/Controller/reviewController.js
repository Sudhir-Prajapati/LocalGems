const Review = require("../Models/reviewModel");
const Booking = require("../Models/bookingModel");
const Talent = require("../Models/talentModel"); 
const { getAllTalents } = require("./talentController");

const createReview = async (req, res) => {
  try {
    const { bookingId, talentId, rating, comment } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (booking.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "You can review only completed bookings",
      });
    }

    if (booking.isReviewed) {
      return res.status(400).json({
        success: false,
        message: "Review already submitted",
      });
    }

    //  CREATE REVIEW FIRST
    const review = await Review.create({
      bookingId,
      userId: req.user._id,
      talentId,
      rating,
      comment,
    });

    //  MARK BOOKING REVIEWED
    booking.isReviewed = true;
    await booking.save();

    //  GET UPDATED REVIEWS (IMPORTANT: AFTER CREATE)
    const allReviews = await Review.find({ talentId });

    //  CALCULATE AVG + COUNT
    const total = allReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = total / allReviews.length;
    const reviewCount = allReviews.length;

    //  UPDATE TALENT
    await Talent.findByIdAndUpdate(talentId, {
      talentRating: avgRating.toFixed(1),
      totalReviews: reviewCount,
    });

    res.status(201).json({
      success: true,
      data: review,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTalentReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ talentId: req.params.talentId })
      .populate("userId", "fullName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user._id })
      .populate({
        path: "talentId",
        populate: {
          path: "userId",
          select: "fullName",
        },
      })
      .populate("bookingId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reviews,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// this is for the take the review for the talent 
const getMyTalentReviews = async (req, res) => { 
  try {
    const talentProfile = await Talent.findOne({ userId: req.user._id });

    if (!talentProfile) {
      return res.status(404).json({
        success: false,
        message: "Talent profile not found",
      });
    }

    const reviews = await Review.find({ talentId: talentProfile._id })
      .populate("userId", "fullName")
      .populate("bookingId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reviews,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



module.exports = { getTalentReviews, getMyTalentReviews,createReview , getMyReviews };
