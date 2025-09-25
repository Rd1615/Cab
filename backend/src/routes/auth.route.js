const express = require("express");
const router = express.Router();
const userController = require("../controller/user.controller.js");
const protectRoute = require("../middleware/auth.middleware.js")

router.post("/signup", userController.signup);
router.post("/login", userController.login);
router.post("/logout",userController.logout);
router.put("/block-driver",userController.BlockDriver);
router.get("/driver",userController.getDriver);
router.post("/driver-license",userController.updateLicense);
router.put("/edit-user",userController.UpdateUser);

router.get("/check", protectRoute.protectRoute, userController.checkAuth);

module.exports = router;
