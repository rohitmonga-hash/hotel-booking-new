require("dotenv").config();

const mongoose = require("mongoose");
const initdata = require("./data.js");

const User = require("../models/user.js");
const Hotel = require("../models/hotels.js");

const mongo_url = process.env.MONGO_URL;


// Connect to MongoDB

async function main() {

    await mongoose.connect(mongo_url);

    console.log("Connected to MongoDB");

}


// Initialize hotel data

const initdb = async () => {

    // Delete existing hotels
    await Hotel.deleteMany({});

    // Find admin user
    const admin = await User.findOne({
        username: "admin"
    });

    console.log("Admin user found:", admin);

    // Stop if admin doesn't exist
    if (!admin) {
        console.log("Admin user not found");
        return;
    }

    // Add admin as owner of every hotel
    const hotels = initdata.map((hotel) => ({
        ...hotel,
        owner: admin._id
    }));

    // Insert hotels
    await Hotel.insertMany(hotels);

    console.log("Data was initialized successfully");

};


// Run

main()
    .then(async () => {

        await initdb();

        await mongoose.connection.close();

        console.log("Database connection closed");

    })
    .catch((err) => {

        console.log("Error:", err);

    });