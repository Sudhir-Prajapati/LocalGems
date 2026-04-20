const Booking = require("../Models/bookingModel");

const createBooking = async (req, res) => {
  try {
    const {
      talentId,
      date,
      startTime,
      endTime,
      totalPrice,
      message,
      eventLocation,
    } = req.body;

    if (!date || !startTime || !endTime || !eventLocation) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const booking = await Booking.create({
      userId: req.user._id,
      talentId,
      date,
      startTime,
      endTime,
      totalPrice,
      message,
      eventLocation,
      status: "pending",
      isReviewed: false,
    });

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate({
      path: "talentId",
      populate: {
        path: "userId",
        select: "fullName state city",
      },
    });

    const now = new Date();

    // 🔥 Update status dynamically
    const updatedBookings = await Promise.all(
      bookings.map(async (booking) => {
        if (booking.status === "confirmed") {
          // Combine date + endTime
          const bookingDateTime = new Date(
            `${booking.date} ${booking.endTime}`,
          );

          if (now > bookingDateTime && booking.status !== "completed") {
            booking.status = "completed";
            await booking.save();
          }
        }
        return booking;
      }),
    );

    res.status(200).json({
      success: true,
      data: updatedBookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    // Only owner can cancel
    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { createBooking, cancelBooking, getMyBookings };
