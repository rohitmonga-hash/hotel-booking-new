require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const passport = require("./config/passport");
const session = require("express-session");
const flash = require("connect-flash");
const ExpressError = require("./utils/ExpressError");

// Routers
const hotelRouter = require("./routes/hotelroute");
const reviewRouter = require("./routes/reviewroute");
const userRouter = require("./routes/userroute");
const bookingRouter = require("./routes/bookingroute");
const paymentRouter = require("./routes/payment");


// MongoDB Atlas
const mongo_url = process.env.MONGO_URL;


// Session
const sessionOptions = {
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
};


// Database Connection

async function main() {

    await mongoose.connect(mongo_url);

    console.log("Connected to MongoDB");


    const port = process.env.PORT || 8080;

    app.listen(port, () => {
        console.log(`Server is listening on port ${port}`);
    });
}

main().catch((err) => {
    console.log("Database connection error:", err);
});


// View Engine

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs", ejsMate);


// Middlewares

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);


// Session

app.use(session(sessionOptions));

app.use(flash());


// Passport

app.use(passport.initialize());
app.use(passport.session());


// Flash + Current User Middleware

app.use((req, res, next) => {

    res.locals.currUser = req.user;

    res.locals.success = req.flash("success");

    res.locals.error = req.flash("error");

    res.locals.razorpayKeyId =
        process.env.RAZORPAY_KEY_ID;

    next();
});


// Home Route

app.get("/", (req, res) => {

    res.send("This is my first big project");

});


// Routes

app.use("/", userRouter);

app.use("/hotels", hotelRouter);

app.use(
    "/hotels/:id/reviews",
    reviewRouter
);

app.use("/", bookingRouter);

app.use("/payment", paymentRouter);


// 404 Handler

app.all("/{*any}", (req, res, next) => {

    next(
        new ExpressError(
            404,
            "Page Not Found"
        )
    );

});


// Error Handler

app.use((err, req, res, next) => {

    console.log(err);

    let {
        statusCode = 500,
        message = "Something Went Wrong"
    } = err;

    res.status(statusCode).render(
        "error.ejs",
        {
            message,
        }
    );

});