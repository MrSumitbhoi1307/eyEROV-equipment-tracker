const express = require('express');
const Equipment = require("../models/Equipment");

const router = express.Router();


router.get("/", async (req, res) => {
    try {
        const equipment = await Equipment.find().sort('-createdAt');

        res.status(200).json(equipment);

    } catch (error) {
        res.status(400).json({
            message: "Failed to fetch equipment",
            error: error.message
        });
    }
});


router.post("/", async (req, res) => {
    try {
        const { name, type, status } = req.body;

        const newEquipment = new Equipment({
            name,
            type,
            status
        });

        const savedEquipment = await newEquipment.save();

       
        const io = req.app.get("io");
        io.emit("equipmentUpdated");

        res.status(201).json({
            message: "Equipment added successfully",
            equipment: savedEquipment
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to add equipment",
            error: error.message
        });
    }
});


router.put("/:id", async (req, res) => {
    try {
        const existingEquipment = await Equipment.findById(req.params.id);

        if (!existingEquipment) {
            return res.status(404).json({
                message: "Equipment not found"
            });
        }

        const updatedEquipment = await Equipment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        
        const io = req.app.get("io");
        io.emit("equipmentUpdated");

        res.status(200).json({
            message: "Equipment updated successfully",
            equipment: updatedEquipment
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update equipment",
            error: error.message
        });
    }
});


router.delete("/:id", async (req, res) => {
    try {
        const deletedEquipment = await Equipment.findByIdAndDelete(
            req.params.id
        );

        if (!deletedEquipment) {
            return res.status(404).json({
                message: "Equipment not found"
            });
        }

       
        const io = req.app.get("io");
        io.emit("equipmentUpdated");

        res.status(200).json({
            message: "Equipment deleted successfully",
            equipment: deletedEquipment
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete equipment",
            error: error.message
        });
    }
});

module.exports = router;
