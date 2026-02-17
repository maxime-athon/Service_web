const mongoose = require("mongoose");

const offreSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            trim: true,
            required: true
        },
        description: {
            type: String,
            trim: true,
            required: true
        },
        company: {
            type: String,
            trim: true,
            required: true
        },
        mode: {
            type: String,
            trim: true,
            enum: ["Remote", "Presence"]
        },
        location: {
            type: String,
            trim: true,
        },
        contrat: {
            type: String, 
            trim: true, 
            enum: ["CDI", "CDD", "Stage", "Freelance", "Alternance"]
        },
        isValid: {
            type: Boolean,
            default: true
        }
    }
)