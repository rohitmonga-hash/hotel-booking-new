const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const hotelSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    latitude : {
      type: Number,
      required: true,
    },

    longitude : {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    roomsAvailable: {
      type: Number,
      required: true,
      min: 0,
    },

   image: {
    url: {
        type: String,
        required: true,
    },
    filename: {
        type: String,
        required: true,
    },
},

    amenities: [
      {
        type: String,
      },
    ],
    owner : {
      type : Schema.Types.ObjectId,
      ref : "User",
      required : true,
    },
    reviews: [
      {
        type: Schema.Types.ObjectId,
        ref: "Review"
      }
    ]
  },
  {
    timestamps: true,
  }
);
const hotel = mongoose.model("Hotel", hotelSchema);
module.exports = hotel;