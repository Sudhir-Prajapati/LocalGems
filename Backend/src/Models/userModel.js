const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
    //this is for the page one 
    email:{
        type:String,
        required: [true,"Email is Required"],
        unique:true,
    },
    password:{
        type:String,
        required: [true, "Password is Required"],
        minLength : 8,
    },
    role:{
        type:String,
        enum: ["user", "talent", "admin"],
        default: "user",
    },
    fullName:{
        type :String,
        trim: true,
    },
    gender:{
        type:String,
        enum:["Male","Female","Other"]
    },
    phone:{
        type:String,
    },
    state:{
        type:String,
    },
    city:{
        type:String,
    },
    userblock:{
        type:String,
        enum: ["No","Yes"],
        default: "No"
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
    isProfileComplete:{
        type:Boolean,
        default: false,
    }
},{timestamps:true});


module.exports = mongoose.model("User",userSchema)


