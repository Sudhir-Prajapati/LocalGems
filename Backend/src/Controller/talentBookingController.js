const talent = require("../Models/talentModel")
const Booking = require("../Models/bookingModel");


const getTalentBookings = async (req, res) => {
  try {
    const userId = req.user._id;

    // find talent profile of logged-in user
    const talentProfile = await talent.findOne({ userId });

    if (!talentProfile) {
      return res.status(404).json({
        success: false,
        message: "Talent profile not found",
      });
    }

    const bookings = await Booking.find({ talentId: talentProfile._id })
      .populate("userId", "fullName state city");

    res.status(200).json({
      success: true,
      data: bookings,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const acceptBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    booking.status = "confirmed";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking accepted",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const rejectBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    booking.status = "rejected";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking rejected",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const talentProfile = await talent.findOne({ userId });

    const bookings = await Booking.find({ talentId: talentProfile._id });

    const totalBookings = bookings.length;
    const pending = bookings.filter(b => b.status === "pending").length;
    const completed = bookings.filter(b => b.status === "completed").length;

    const now = new Date();

    // ✅ WEEKLY (LAST 7 DAYS)
    const last7Days = new Date();
    last7Days.setDate(now.getDate() - 7);

    let weeklyEarnings = 0;

    // ✅ MONTH LOGIC (already yours)
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonth = lastMonthDate.getMonth();
    const lastMonthYear = lastMonthDate.getFullYear();

    let thisMonthEarnings = 0;
    let lastMonthEarnings = 0;

    bookings.forEach(b => {
      if (b.status === "completed") {
        const bookingDate = new Date(b.date);

        //  WEEKLY
        if (bookingDate >= last7Days && bookingDate <= now) {
          weeklyEarnings += b.totalPrice;
        }

        //  THIS MONTH
        if (
          bookingDate.getMonth() === currentMonth &&
          bookingDate.getFullYear() === currentYear
        ) {
          thisMonthEarnings += b.totalPrice;
        }

        //  LAST MONTH
        if (
          bookingDate.getMonth() === lastMonth &&
          bookingDate.getFullYear() === lastMonthYear
        ) {
          lastMonthEarnings += b.totalPrice;
        }
      }
    });

    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        pending,
        completed,
        totalEarnings: thisMonthEarnings,
        thisMonthEarnings,
        lastMonthEarnings,
        weeklyEarnings, 
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
    getTalentBookings , rejectBooking , acceptBooking , getDashboardStats
}
