const express = require("express");
const router = express.Router();

const { isLoggedIn } = require("../middleware");
const bookingController = require("../controllers/booking");

router.post(
    "/hotels/:id/book",
    isLoggedIn,
    bookingController.createBooking
);

router.get(
    "/hotels/:id/availability",
    isLoggedIn,
    bookingController.checkAvailability
);

router.get(
    "/bookings",
    isLoggedIn,
    bookingController.myBookings
);

router.delete(
    "/bookings/:id",
    isLoggedIn,
    bookingController.cancelBooking
);

router.get(
    "/bookings/:id",
    isLoggedIn,
    bookingController.showBooking
);

router.delete(
    "/bookings/:id",
    isLoggedIn,
    bookingController.cancelBooking
);


module.exports = router;