// const jwt = require("jsonwebtoken");

// const User = require("../Models/userModel");

// require("dotenv").config();

// const protect = async (req, res, next) => {
//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     try {
//       token = req.headers.authorization.split(" ")[1];

//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       req.user = await User.findById(decoded.id).select("-password");

//       console.log("In middware user : ", req.user);

//       if (!req.user) {
//         return res.status(401).json({
//           success: false,

//           message: "User no longer exists.",
//         });
//       }

//       next();
//     } catch (error) {
//       console.error("Auth Error:", error.message);

//       res.status(401).json({
//         success: false,

//         message: "Not authorized, token failed",
//       });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Not authorized, no token provided",
//     });
//   }
// };

// module.exports = { protect };

const jwt = require("jsonwebtoken");
const User = require("../Models/userModel");
require("dotenv").config();

const protect = async (req, res, next) => {
  let token;

  // 1. CHANGE: Look for the token in cookies instead of headers
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  // 2. Fallback: Still allow Authorization header (optional, good for testing in Postman)
  else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, no token provided",
    });
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user to the request object
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists.",
      });
    }

    if (req.user.userblock === "Yes") {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked by admin",
      });
    }

    next();
  } catch (error) {
    console.error("Auth Error:", error.message);
    res.status(401).json({
      success: false,
      message: "Not authorized, token failed",
    });
  }
};

module.exports = { protect };

