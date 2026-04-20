const router = require("express").Router();
const userController = require("../Controller/userController")
const {protect} = require("../Middleware/userMiddleware")

router.post("/signup",userController.signup);
router.patch("/complete-profile",protect,userController.completeProfile)
router.post("/login",userController.login);
router.get("/get-me", protect, userController.getMe);
router.post("/logout", protect, userController.logout);

module.exports = router;

