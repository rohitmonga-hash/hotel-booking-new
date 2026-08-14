const Hotel = require("../models/hotels");

module.exports.index = async (req, res) => {

    const { search, maxPrice , minRating , page } = req.query;
     const limit = 6;
    const currentPage = Number(page) || 1;
    const skip = (currentPage - 1) * limit;

    let filter = {};

    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { city: { $regex: search, $options: "i" } },
            { state: { $regex: search, $options: "i" } }
        ];
    }

    if (maxPrice) {
        filter.price = { $lte: Number(maxPrice) };
    }
    if (minRating) {
    filter.rating = { $gte: Number(minRating) };
    }
    const allhotels = await Hotel.find(filter).skip(skip).limit(limit);

    res.render("hotels/index.ejs", { allhotels, currentPage });
};
// NEW
module.exports.renderNewForm = (req, res) => {
    res.render("hotels/new.ejs");
};

// CREATE
module.exports.createHotel = async (req, res) => {
   // console.log(req.body);
    const newHotel = new Hotel(req.body.hotel);

    newHotel.owner = req.user._id;
    
    newHotel.image = {
    url: req.file.path,
    filename: req.file.filename,
};

    if (req.body.hotel.amenities) {
        newHotel.amenities = req.body.hotel.amenities
            .split(",")
            .map(item => item.trim());
    }

    await newHotel.save();

    req.flash("success", "Hotel created successfully");

    res.redirect("/hotels");
};

// SHOW
module.exports.showHotel = async (req, res) => {

    const { id } = req.params;

    const hotel = await Hotel.findById(id)
        .populate("owner")
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        });

    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect("/hotels");
    }

    res.render("hotels/show.ejs", { hotel });
};

// EDIT
module.exports.renderEditForm = async (req, res) => {

    const { id } = req.params;

    const hotel = await Hotel.findById(id);

    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect("/hotels");
    }

    res.render("hotels/edit.ejs", { hotel });
};

// UPDATE
module.exports.updateHotel = async (req, res) => {

    const { id } = req.params;

    if (req.body.hotel.amenities) {
        req.body.hotel.amenities = req.body.hotel.amenities
            .split(",")
            .map(item => item.trim());
    }

    const hotel = await Hotel.findByIdAndUpdate(
        id,
        req.body.hotel
    );

    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect("/hotels");
    }

    req.flash("success", "Hotel updated successfully");

    res.redirect(`/hotels/${id}`);
};

// DELETE
module.exports.destroyHotel = async (req, res) => {

    const { id } = req.params;

    const hotel = await Hotel.findByIdAndDelete(id);

    if (!hotel) {
        req.flash("error", "Hotel not found!");
        return res.redirect("/hotels");
    }

    req.flash("success", "Hotel deleted successfully");

    res.redirect("/hotels");
};