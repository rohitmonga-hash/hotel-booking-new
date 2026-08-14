const Joi = require("joi");

module.exports.hotelSchema = Joi.object({
    hotel: Joi.object({
        name: Joi.string().required(),

        city: Joi.string().required(),

        state: Joi.string().required(),

        description: Joi.string().required(),

        price: Joi.number().required().min(1),

        rating: Joi.number().min(0).max(5),

        roomsAvailable: Joi.number().required().min(0),

        latitude: Joi.number().required(),

        longitude: Joi.number().required(),

        image: Joi.string().allow("", null),

        amenities: Joi.alternatives().try(
            Joi.array().items(Joi.string()),
            Joi.string()
        )
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        comment: Joi.string().required(),

        rating: Joi.number().required().min(1).max(5)
    }).required()
});