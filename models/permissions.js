const mongoose = require("mongoose");

const permissionSchema = mongoose.Schema(
    {
        role: {
            type: String,
            trim: true,
            required: true,
            enum: ["superadmin", "admin", "employeur", "candidat"]
        },
        permissions: {
            type: [String],
            required: true,
            enum: ["create", "read", "update", "delete"]
        }
    },
    {
        timestamps: true
    }
);

const Permission = mongoose.model("Permission", permissionSchema);

module.exports = Permission;