const mongoose = require("mongoose");
const userSchema = require("./user");

const profileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    firstName: {
        type: String,
        trim: true
    },
    lastName: {
        type: String,
        trim: true
    },
    dateOfBirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ["male", "female"],
    },
    phone: {
        type: String,
        trim: true
    },
    about: {
        type: String,
        trim: true
    },
    address: {
        type: String,
        trim: true
    },
    type: {
        type: String,
        trim: true,
        enum: ["entreprise", "particulier"]
    },
    website: {
        type: String,
        trim: true
    },
    socialMedias: [{
        type: String,
        trim: true
    }],
    educations: [{
        type: String,
        trim: true
    }],
    skills: [{
        type: String,
        trim: true
    }],
    languages: [{
        type: String,
        trim: true
    }],
    hobbies: [{
        type: String,
        trim: true
    }],
    isVerified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true, 
    virtuals: {
        age: {
            get() {
                return new Date().getFullYear() - this.dateOfBirth.getFullYear();
            },
            set(value) {
                this.dateOfBirth = new Date(value);
            }
        },
        fullName: {
            get() {
                return `${this.firstName} ${this.lastName}`;
            }
        }
    }
});

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;