const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const User = require("../models/user");

// =======================
// Local Strategy
// =======================

passport.use(new LocalStrategy(User.authenticate()));

// =======================
// Google Strategy
// =======================

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "/auth/google/callback",
        },

        async (accessToken, refreshToken, profile, done) => {
            try {

                let user = await User.findOne({
                    email: profile.emails[0].value,
                });

                if (!user) {

                    user = new User({
                        username: profile.displayName,
                        email: profile.emails[0].value,
                    });

                    await User.register(
                        user,
                        Math.random().toString(36)
                    );
                }

                return done(null, user);

            } catch (err) {
                return done(err, null);
            }
        }
    )
);

// =======================
// Session
// =======================

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

module.exports = passport;