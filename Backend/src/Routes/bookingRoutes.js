const router = require("express").Router();
const { createBooking , cancelBooking, getMyBookings } = require("../Controller/bookingController");
const { protect } = require("../Middleware/userMiddleware");

router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.put("/cancel/:id", protect, cancelBooking);

module.exports = router;