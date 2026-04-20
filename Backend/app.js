const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();
app.use(express.json());
app.use(cookieParser()); //  Use it before routes
app.use(cors({
    origin: "http://localhost:5173", // Replace with your frontend URL
    credentials: true //  Allow cookies
}));

const DBConnection = require("./src/Utils/DBConnection");
DBConnection();

const userRoutes = require("./src/Routes/userRoutes")
app.use("/user",userRoutes);

const talentRoutes = require("./src/Routes/talentRoutes");
app.use("/talent",talentRoutes);

const bookingRoutes = require("./src/Routes/bookingRoutes");
app.use("/booking", bookingRoutes);

const talentBookingRoutes = require("./src/Routes/talentBookingRoutes");
app.use("/booking", talentBookingRoutes); 

const adminRoutes = require("./src/Routes/adminRoutes");
app.use("/admin", adminRoutes);


const reviewRoutes = require("./src/Routes/reviewRoutes");
app.use("/review", reviewRoutes);

const PORT = process.env.PORT || 5000
app.listen(PORT,()=>{
    console.log(`Server Started on the PORT : ${PORT}`);
})
