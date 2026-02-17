const mongoose = require("mongoose");

const reviewSchema = mongoose.Schema(
    {
        notedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        notedFor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        notedOn: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Offre",
            required: true
        },
        rating: {
            type: Number,
            min: 1,
            max: 5,
            required: true
        },
        comment: {
            type: String,
            trim: true,
        }
    }
)

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
