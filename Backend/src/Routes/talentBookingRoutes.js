const router = require("express").Router();
const {getTalentBookings , getDashboardStats, acceptBooking , rejectBooking} = require("../Controller/talentBookingController");
const {protect} = require("../Middleware/userMiddleware")


router.get("/talent-bookings", protect, getTalentBookings);
router.put("/accept/:id", protect, acceptBooking);
router.put("/reject/:id", protect, rejectBooking);
router.get("/stats", protect, getDashboardStats);

module.exports = router;