const User = require("../Models/userModel");
const Talent = require("../Models/talentModel");
const Booking = require("../Models/bookingModel");
const bcrypt = require("bcrypt");


const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalTalents = await Talent.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const bookings = await Booking.find();

    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const rejected = bookings.filter((b) => b.status === "rejected").length;

    const totalRevenue = bookings
      .filter((b) => b.status === "confirmed")
      .reduce((sum, b) => sum + b.totalPrice, 0);

    const last7Days = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(today.getDate() - i);

      const dayStart = new Date(day.setHours(0, 0, 0, 0));
      const dayEnd = new Date(day.setHours(23, 59, 59, 999));

      const count = bookings.filter(
        (b) =>
          new Date(b.createdAt) >= dayStart && new Date(b.createdAt) <= dayEnd,
      ).length;

      last7Days.push({
        date: dayStart.toISOString().slice(5, 10), // MM-DD
        count,
      });
    }

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalTalents,
        totalBookings,
        totalRevenue,
        pending,
        confirmed,
        rejected,
        chartData: last7Days,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    //  only admin access
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const users = await User.find({
      role: { $eq : "user" }, //  remove admin
    }).select("-password");

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const toggleUserBlock = async (req, res) => {
  try {
    // only admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Toggle block
    if (user.userblock === "Yes") {
      user.userblock = "No";
      user.status = "active";   // UNBLOCK → ACTIVE
    } else {
      user.userblock = "Yes";
      user.status = "inactive"; // BLOCK → INACTIVE
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.userblock === "Yes" ? "Blocked" : "Unblocked"}`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const bookings = await Booking.find()
      .populate("userId", "fullName email")
      .populate({
        path: "talentId",
        populate: {
          path: "userId",
          select: "fullName email",
        },
      });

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

const createAdmin = async (req, res) => {
  try {
    // only admin can create admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const { email, password } = req.body;

    // validation (same as login frontend)
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    //  check existing admin
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create admin
    const newAdmin = await User.create({
      email,
      password: hashedPassword,
      role: "admin",
      isProfileComplete: true,
    });

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: {
        id: newAdmin._id,
        email: newAdmin.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllTalents = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    const talents = await Talent.find()
      .populate("userId", "fullName email state city status userblock")

    res.status(200).json({
      success: true,
      data: talents,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getAdminStats, getAllUsers, toggleUserBlock , getAllBookings , createAdmin , getAllTalents};
