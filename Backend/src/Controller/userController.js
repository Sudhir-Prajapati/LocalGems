const User = require("../Models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

require("dotenv").config();

const cookieOptions = {
  httpOnly: true, // Prevents JS from accessing the cookie (XSS protection)
  secure: process.env.NODE_ENV === "production", // Only use HTTPS in production
  sameSite: "Lax", // Helps prevent CSRF
  maxAge: 24 * 60 * 60 * 1000, // 1 day
};

const signup = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, cookieOptions).status(201).json({
      success: true,
      message: "Account Created. Please Complete Your Profile.",
      userId: user._id,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const completeProfile = async (req, res) => {
  try {
    // this id come from the middleware that protecting the routes
    const userId = req.user._id;

    const { fullName, gender, phone, state, city } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        fullName,
        gender,
        phone,
        state,
        city,
        isProfileComplete: true,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user.userblock === "Yes") {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked by admin",
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email. Please Try Again.",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password. Please Try Again.",
      });
    }

    user.status = "active";
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    // CHANGE: Attach token to cookie and remove from JSON body
    res
      .cookie("token", token, cookieOptions)
      .status(200)
      .json({
        success: true,
        message: "Login Successful.",
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
          fullName: user.fullName,
          isProfileComplete: user.isProfileComplete,
        },
      });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMe = async (req, res) => {
  try {
    console.log("in the getme => ", req.user);

    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const logout = async (req, res) => {
  try {
    const userId = req.user._id;

    // ✅ Set status inactive
    await User.findByIdAndUpdate(userId, {
      status: "inactive",
    });

    // ✅ Clear cookie
    res.clearCookie("token", cookieOptions).status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  signup,
  completeProfile,
  login,
  getMe,
  logout,
};
