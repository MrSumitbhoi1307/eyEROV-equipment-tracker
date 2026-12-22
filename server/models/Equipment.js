const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
            
        },
        type: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: ["Available", "In Use","Maintenance"],
            required: true
        }
    },
    {
        timestamps: true
    }
    );

    const Equipment = mongoose.model("equipment", equipmentSchema);

    module.exports = Equipment;