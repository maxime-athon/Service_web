const mongoose = require("mongoose");

const RessourceSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: true
        },
        description: {
            type: String,
            trim: true,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Ressource = mongoose.model("Ressource", RessourceSchema);