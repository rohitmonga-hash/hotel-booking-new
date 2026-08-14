const mongoose = require("mongoose");
const passportLocalMongoose =
    require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
    },

    googleId: {
        type: String,
        default: null,
    },

    facebookId: {
        type: String,
        default: null,
    },

    profileImage: {
        type: String,
        default: "",
    }
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);