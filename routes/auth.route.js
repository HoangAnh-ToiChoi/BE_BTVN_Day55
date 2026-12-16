const express = require("express");
const authController = require("../controllers/auth.controller");
const authRequired = require("../middlewares/authRequired");

const router = express();

router.post("/login", authController.login);
router.post("/register", authController.register);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authRequired, authController.logout);

module.exports = router;
