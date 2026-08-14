const Hotel = require("./models/hotels");
const Review = require("./models/review");
const { hotelSchema, reviewSchema } = require("./schemas");
const ExpressError = require("./utils/ExpressError");

// =======================
// CHECK LOGIN
// =======================

module.exports.isLoggedIn = (req, res, next) => {

    if (!req.isAuthenticated()) {

        req.session.redirectUrl = req.originalUrl;

        req.flash("error", "Please Login First!");

        return res.redirect("/login");
    }

    next();
};

// =======================
// SAVE REDIRECT URL
// =======================

module.exports.saveRedirectUrl = (req, res, next) => {

    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }

    next();
};

// =======================
// HOTEL OWNER CHECK
// =======================

module.exports.isOwner = async (req, res, next) => {

    const { id } = req.params;

    const hotel = await Hotel.findById(id);

    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect("/hotels");
    }

    if (!hotel.owner.equals(req.user._id)) {

        req.flash("error", "You are not authorized to perform this action.");

        return res.redirect(`/hotels/${id}`);
    }

    next();
};

// =======================
// REVIEW AUTHOR CHECK
// =======================

module.exports.isReviewAuthor = async (req, res, next) => {

    const { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error", "Review not found!");
        return res.redirect(`/hotels/${id}`);
    }

    if (!review.author.equals(req.user._id)) {

        req.flash("error", "You are not authorized to perform this action.");

        return res.redirect(`/hotels/${id}`);
    }

    next();
};


module.exports.validateHotel = (req, res, next) => {

    const { error } = hotelSchema.validate(req.body);

    if (error) {

        let errMsg = error.details.map(el => el.message).join(",");

        throw new ExpressError(400, errMsg);

    }

    next();
};

module.exports.validateReview = (req, res, next) => {

    const { error } = reviewSchema.validate(req.body);

    if (error) {

        let errMsg = error.details.map(el => el.message).join(",");

        throw new ExpressError(400, errMsg);

    }

    next();

};