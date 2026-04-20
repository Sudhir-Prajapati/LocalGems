const mongoose = require("mongoose");

require("dotenv").config()

const DBConnection = () =>{
    mongoose.connect(process.env.MONGO_URL).then(() => {
        console.log("Database Connection Successfully.");
    }).catch((err) =>{
        console.error("Error : ",err.message);
        process.exit(1);
    })
}

module.exports = DBConnection;
