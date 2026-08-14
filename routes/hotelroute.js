const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync");
const multer = require("multer");
const { storage } = require("../cloudConfig");

const upload = multer({ storage });
const hotelController = require("../controllers/hotel");

const {
    isLoggedIn,
    isOwner,
    validateHotel
} = require("../middleware");

// INDEX
router.get(
    "/",
    wrapAsync(hotelController.index)
);

// NEW
router.get(
    "/new",
    isLoggedIn,
    hotelController.renderNewForm
);

// CREATE
router.post(
    "/",
    isLoggedIn,
    upload.single("hotel[image]"),
    validateHotel,
    wrapAsync(hotelController.createHotel)
);

// SHOW
router.get(
    "/:id",
    wrapAsync(hotelController.showHotel)
);

// EDIT
router.get(
    "/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(hotelController.renderEditForm)
);

// UPDATE
router.put(
    "/:id",
    isLoggedIn,
    isOwner,
    validateHotel,
    wrapAsync(hotelController.updateHotel)
);

// DELETE
router.delete(
    "/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(hotelController.destroyHotel)
);

module.exports = router;