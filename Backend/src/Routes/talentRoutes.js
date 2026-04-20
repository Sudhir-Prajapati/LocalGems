const router = require("express").Router();

const talentController = require("../Controller/talentController");
const {protect} = require("../Middleware/userMiddleware");

const upload = require("../Middleware/multer");

router.put("/talent-registration", protect, upload.fields([
  { name: "profilePic", maxCount: 1 },
  { name: "demoVideo", maxCount: 1 }
]), talentController.talentProfile);

router.get("/all",talentController.getAllTalents);
router.get("/me", protect, talentController.getMyTalentProfile);
router.get("/:id", talentController.getTalentById);
router.put("/view/:id", talentController.incrementProfileView);

module.exports = router;
