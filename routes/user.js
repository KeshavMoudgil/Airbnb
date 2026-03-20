const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirect } = require("../middleware/login");
const { SignupForm, createSignup, loginForm, createLogin, logOut } = require("../controller/users");
const router = express.Router();

router.route("/signup")
.get(SignupForm)
.post(createSignup)

// router.get("/signup", SignupForm);

// router.post("/signup", createSignup)


router.get("/login",loginForm);

router.post("/login",
    saveRedirect,
     passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true,
     }), createLogin );
    

router.get("/logout",logOut);

module.exports = router;