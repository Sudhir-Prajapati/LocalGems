const router = require("express").Router();
const { createReview,getMyTalentReviews, getTalentReviews , getMyReviews } = require("../Controller/reviewController");
const { protect } = require("../Middleware/userMiddleware");

// Create review
router.post("/", protect, createReview);
router.get("/my-reviews", protect, getMyReviews);
// Get reviews of talent
router.get("/:talentId", getTalentReviews);
router.get("/talent/my-reviews", protect, getMyTalentReviews);

module.exports = router;