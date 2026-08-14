const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Booking = require("../models/booking");
const Hotel = require("../models/hotels");
module.exports.createOrder = async (req, res) => {
    try {
        const { amount } = req.body;

        const options = {
            amount: Number(amount) * 100,
            currency: "INR",
            receipt: "hotel_booking_" + Date.now()
        };

        const order = await razorpay.orders.create(options);

        res.json(order);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: "Unable to create payment order"
        });
    }
};

module.exports.verifyPayment = async (req, res) => {

    try {

        const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    booking
} = req.body;

        const body =
            razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature =
            crypto
                .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
                .update(body.toString())
                .digest("hex");

        if (expectedSignature !== razorpay_signature) {

            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
            
        }
        const hotel = await Hotel.findById(booking.hotelId);

if (!hotel) {
    return res.status(404).json({
        success: false,
        message: "Hotel not found"
    });
}

const newBooking = new Booking({
    hotel: hotel._id,
    user: req.user._id,
    checkIn: new Date(booking.checkIn),
    checkOut: new Date(booking.checkOut),
    rooms: Number(booking.rooms),
    totalPrice: Number(booking.totalPrice)
});

await newBooking.save();

        res.json({
            success: true,
            message: "Payment verified successfully and booking confirmed"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Payment verification error"
        });

    }

};