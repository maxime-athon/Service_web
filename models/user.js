const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            trim: true,
            required: true
        },
        email: {
            type: String,
            trim: true,
            required: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"]
        },
        password: {
            type: String,
            trim: true,
            minlength: 4,
            maxlength: 255,
            required: true
        },

        role: {
            type: String, 
            enum: ["superadmin", "admin", "employeur", "candidat"],
            default: "candidat"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;