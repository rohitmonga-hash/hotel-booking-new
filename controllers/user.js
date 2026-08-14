const passport = require("passport");
const User = require("../models/user");

// ======================
// SIGNUP PAGE
// ======================

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// ======================
// SIGNUP
// ======================

module.exports.signup = async (req, res, next) => {
    try {

        let { username, email, password } = req.body;

        const newUser = new User({
            username,
            email
        });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {

            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to Hotel Booking");

            res.redirect("/hotels");

        });

    }
    catch (err) {

        req.flash("error", err.message);

        res.redirect("/signup");

    }
};

// ======================
// LOGIN PAGE
// ======================

module.exports.renderLoginForm = (req, res) => {

    res.render("users/login.ejs");

};

// ======================
// LOGIN
// ======================

module.exports.login = (req, res) => {

    req.flash("success", "Welcome Back!");

    let redirectUrl = res.locals.redirectUrl || "/hotels";

    res.redirect(redirectUrl);

};

// ======================
// LOGOUT
// ======================

module.exports.logout = (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }

        req.flash("success", "Successfully Logged Out");

        res.redirect("/hotels");

    });

};

module.exports.googleLogin = (req, res) => {
    req.flash("success", "Welcome Back!");
    res.redirect("/hotels");
};