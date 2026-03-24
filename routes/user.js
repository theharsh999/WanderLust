const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const usersController = require("../controllers/users");

router.route("/signup")
.get(usersController.renderSignUpPage)
.post(wrapAsync(usersController.registerUser));
 
router.route("/login")
.get(saveRedirectUrl, usersController.renderLoginPage)
.post(
    saveRedirectUrl,
    passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }), 
    wrapAsync(usersController.login));

router.get("/logout", usersController.logout)

module.exports = router;