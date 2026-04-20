const router = require("express").Router();
const { getAdminStats , getAllTalents ,getAllBookings , createAdmin , getAllUsers , toggleUserBlock } = require("../Controller/adminController");
const { protect } = require("../Middleware/userMiddleware");

router.get("/stats", protect, getAdminStats);
router.get("/users", protect, getAllUsers);
router.put("/users/:id/block", protect, toggleUserBlock);
router.get("/bookings", protect, getAllBookings);
router.post("/create-admin", protect, createAdmin);
router.get("/talents", protect, getAllTalents);

module.exports = router;