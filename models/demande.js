const mongoose = require("mongoose");
const userSchema = require('./user');
const offreSchema = require('./offre');

const demandeSchema = mongoose.Schema(
    {
        postulants: [userSchema],
        offre: offreSchema,
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected", "completed"],
            default: "pending"
        }
    }, 
    {
        timestamps: true
    }
);


const Demande = mongoose.model("Demande", demandeSchema);

module.exports = Demande;