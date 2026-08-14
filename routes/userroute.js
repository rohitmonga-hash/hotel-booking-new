const express = require("express");
const router = express.Router();

const passport = require("passport");

const userController = require("../controllers/user");

router.get(
    "/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
    })
);


// ======================
// SIGNUP PAGE
// ======================

router.get(
    "/signup",
    userController.renderSignupForm
);

// ======================
// SIGNUP
// ======================

router.post(
    "/signup",
    userController.signup
);

// ======================
// LOGIN PAGE
// ======================

router.get(
    "/auth/google/callback",
    passport.authenticate("google", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.googleLogin
);

router.get(
    "/login",
    userController.renderLoginForm
);

// ======================
// LOGIN
// ======================

router.post(
    "/login",

    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),

    userController.login
);

// ======================
// LOGOUT
// ======================

router.get(
    "/logout",
    userController.logout
);

module.exports = router;