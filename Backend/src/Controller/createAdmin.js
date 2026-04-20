const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

require("dotenv").config({ path: "../../.env" });

const User = require("../Models/userModel");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });

    if (existingAdmin) {
      console.log("Admin already exists");
      return process.exit();
    }

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    const admin = await User.create({
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "admin",
      isProfileComplete: true,
    });

    console.log("✅ Admin created:", admin.email);
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();  