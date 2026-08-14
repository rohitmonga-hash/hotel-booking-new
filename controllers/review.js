const Hotel = require("../models/hotels");
const Review = require("../models/review");

// CREATE REVIEW
module.exports.createReview = async (req, res) => {

    const { id } = req.params;

    const hotel = await Hotel.findById(id);

    if (!hotel) {
        req.flash("error", "Hotel not found");
        return res.redirect("/hotels");
    }

    const review = new Review(req.body.review);

    review.author = req.user._id;

    await review.save();

    hotel.reviews.push(review);

    await hotel.save();

    req.flash("success", "Review added successfully");

    res.redirect(`/hotels/${id}`);
};

// EDIT REVIEW PAGE
module.exports.renderEditForm = async (req, res) => {

    const { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/hotels/${id}`);
    }

    res.render("reviews/edit.ejs", {
        review,
        hotelId: id
    });

};

// UPDATE REVIEW
module.exports.updateReview = async (req, res) => {

    const { id, reviewId } = req.params;

    await Review.findByIdAndUpdate(
        reviewId,
        req.body.review
    );

    req.flash("success", "Review updated successfully");

    res.redirect(`/hotels/${id}`);

};

// DELETE REVIEW
module.exports.destroyReview = async (req, res) => {

    const { id, reviewId } = req.params;

    await Hotel.findByIdAndUpdate(id, {
        $pull: {
            reviews: reviewId
        }
    });

    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted successfully");

    res.redirect(`/hotels/${id}`);

};