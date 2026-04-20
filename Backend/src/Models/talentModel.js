const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const talentModel = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
      unique: true,
    },
    expLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Expert"],
      required: false,
    },
    primarySkill: {
      type: String,
      required: false,
    },
    youtubeLink: {
      type: String,
      required: false,
    },
    instagramLink: {
      type: String,
      required: false,
    },
    hourlyRate: {
      type: Number,
      required: false,
    },
    languages: {
      type: [String],
      required: false,
    },
    talentRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    travel: {
      type: String,
      enum: [
        "Within City Only",
        "Across Other States",
        "Worldwide / International",
      ],
      required: false,
    },
    availability: {
      type: String,
      required: false,
    },
    summary: {
      type: String,
      required: false,
      minLength: 20,
    },
    phone: {
      type: String,
    },
    contactMethod: {
      type: String,
      enum: ["email", "phone"],
      default: "email",
    },
    profileViews: {
      type: Number,
      default: 0,
    },
    profilePic: {
      type: String,
    },
    demoVideo: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Talent", talentModel);
