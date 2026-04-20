const talent = require("../Models/talentModel");
const uploadToCloudinary = require("../Utils/CloudinaryUtils");
const mongoose = require("mongoose");

const talentProfile = async (req, res) => {
  try {
    console.log("FILES:", req.files);
    let profilePicUrl = "";
    let demoVideoUrl = "";

    if (req.files && req.files.profilePic) {
      const imageUpload = await uploadToCloudinary(
        req.files.profilePic[0].path,
      );
      profilePicUrl = imageUpload.secure_url;
      console.log(
        "for the image : ",
        imageUpload,
        " and secure : ",
        imageUpload.secure_url,
      );
    }
    if (req.files && req.files.demoVideo) {
      const videoUpload = await uploadToCloudinary(req.files.demoVideo[0].path);
      demoVideoUrl = videoUpload.secure_url;
      console.log(
        "for the video : ",
        videoUpload,
        " and secure : ",
        videoUpload.secure_url,
      );
    }

    const userId = req.user._id;

    const talentData = {
      userId,
      ...req.body,
      // profilePic: profilePicUrl,
      // demoVideo: demoVideoUrl,
      ...(profilePicUrl && { profilePic: profilePicUrl }),
      ...(demoVideoUrl && { demoVideo: demoVideoUrl }),
      languages:
        typeof req.body.languages === "string"
          ? req.body.languages.split(",").map((s) => s.trim())
          : req.body.languages,
    };
    console.log("Talent Data : ", talentData);

    const cleanData = Object.fromEntries(
      Object.entries(talentData).filter(
        ([_, v]) => v !== "" && v !== null && v !== undefined,
      ),
    );

    const profile = await talent.findOneAndUpdate(
      { userId: userId },
      { $set: cleanData },
      { returnDocument: "after", upsert: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Professional talent profile saved successfully.",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error saving talent details",
      error: error.message,
    });
  }
};

const getAllTalents = async (req, res) => {
  try {
    const { skill, state, city, price, experience, availability } = req.query;

    let filter = {};

    if (skill) filter.primarySkill = skill;
    if (price) filter.hourlyRate = { $lte: Number(price) };
    if (experience) filter.expLevel = experience;
    if (availability) filter.availability = availability;

    const talents = await talent.find(filter).populate({
      path: "userId",
      match: {
        ...(state && { state: new RegExp(state, "i") }),
        ...(city && { city: new RegExp(city, "i") }),
      },
      select: "fullName email state city",
    });

    const filteredTalents = talents.filter((t) => t.userId !== null);

    res.status(200).json({
      success: true,
      data: filteredTalents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTalentById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid talent ID",
      });
    }

    const talentData = await talent
      .findById(req.params.id)
      .populate("userId", "fullName email state city");

    if (!talentData) {
      return res.status(404).json({
        success: false,
        message: "Talent not found",
      });
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid talent ID",
      });
    }

    res.status(200).json({
      success: true,
      data: talentData,
    });
  } catch (error) {
    console.error("GET TALENT ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyTalentProfile = async (req, res) => {
  try {
    console.log("User ID:", req.user._id);

    const profile = await talent
      .findOne({ userId: req.user._id })
      .populate("userId", "fullName email state city gender phone");

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Talent profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const incrementProfileView = async (req, res) => {
  try {
    const { id } = req.params;

    const talentProfile = await talent.findByIdAndUpdate(
      id,
      { $inc: { profileViews: 1 } },
      { new: true },
    );

    res.status(200).json({
      success: true,
      data: talentProfile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  talentProfile,
  getAllTalents,
  getTalentById,
  getMyTalentProfile,
  incrementProfileView,
};
