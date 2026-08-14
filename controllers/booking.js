const Booking = require("../models/booking");
const Hotel = require("../models/hotels");

module.exports.createBooking = async (req, res) => {

    const { id } = req.params;

    const {
        checkIn,
        checkOut,
        rooms
    } = req.body.booking;

    const hotel = await Hotel.findById(id);

    if (!hotel) {
        req.flash("error", "Hotel not found");
        return res.redirect("/hotels");
    }

    const numberOfRooms = Number(rooms);

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
        req.flash("error", "Check-in date cannot be in the past");
        return res.redirect(`/hotels/${id}`);
    }
    if (end <= start) {
        req.flash("error", "Check-out date must be after check-in date");
        return res.redirect(`/hotels/${id}`);
    }

    if (numberOfRooms > hotel.roomsAvailable) {
        req.flash("error", "Not enough rooms available");
        return res.redirect(`/hotels/${id}`);
    }

    const overlappingBookings = await Booking.find({
        hotel: hotel._id,

        checkIn: { $lt: end },

        checkOut: { $gt: start }
    });

    let bookedRooms = 0;

    for (let booking of overlappingBookings) {
        bookedRooms += booking.rooms;
    }

    const availableRooms =
        hotel.roomsAvailable - bookedRooms;

    if (numberOfRooms > availableRooms) {
        req.flash(
            "error",
            `Only ${availableRooms} rooms are available for these dates`
        );

        return res.redirect(`/hotels/${id}`);
    }

    const millisecondsPerDay =
        1000 * 60 * 60 * 24;

    const days = Math.ceil(
        (end - start) / millisecondsPerDay
    );

    const totalPrice =
        days * numberOfRooms * hotel.price;

    const booking = new Booking({
        hotel: hotel._id,
        user: req.user._id,
        checkIn: start,
        checkOut: end,
        rooms: numberOfRooms,
        totalPrice: totalPrice
    });

    await booking.save();


    req.flash(
        "success",
        "Hotel booked successfully!"
    );

    res.redirect(`/hotels/${id}`);
};

module.exports.myBookings = async (req, res) => {

    const bookings = await Booking.find({
        user: req.user._id
    }).populate("hotel");

    res.render("bookings/index.ejs", {
        bookings
    });
};


module.exports.showBooking = async (req, res) => {

    const { id } = req.params;

    const booking = await Booking.findById(id)
        .populate("hotel")
        .populate("user");

    if (!booking) {
        req.flash("error", "Booking not found");
        return res.redirect("/bookings");
    }

    if (!booking.user._id.equals(req.user._id)) {
        req.flash("error", "You are not allowed to view this booking");
        return res.redirect("/bookings");
    }

    res.render("bookings/show.ejs", {
        booking
    });
};

module.exports.checkAvailability = async (req, res) => {

    const { id } = req.params;
    const { checkIn, checkOut } = req.query;

    const hotel = await Hotel.findById(id);

    if (!hotel) {
        return res.json({
            available: false,
            message: "Hotel not found"
        });
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    if (end <= start) {
        return res.json({
            available: false,
            message: "Invalid dates"
        });
    }

    const overlappingBookings = await Booking.find({
        hotel: hotel._id,
        checkIn: { $lt: end },
        checkOut: { $gt: start }
    });

    let bookedRooms = 0;

    for (let booking of overlappingBookings) {
        bookedRooms += booking.rooms;
    }

    const availableRooms =
        hotel.roomsAvailable - bookedRooms;

    res.json({
        availableRooms
    });
};
module.exports.cancelBooking = async (req, res) => {

    const { id } = req.params;

    const booking = await Booking.findOne({
        _id: id,
        user: req.user._id
    });

    if (!booking) {
        req.flash("error", "Booking not found");
        return res.redirect("/bookings");
    }

    await Booking.findByIdAndDelete(id);

    req.flash("success", "Booking cancelled successfully");

    res.redirect("/bookings");
};