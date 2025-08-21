const express = require("express");
const router = express.Router();
const Crop = require("../models/crops");

// Add crop
router.post("", async (req, res) => {
    try {
        const { name, quantity, pricePerKg } = req.body;
        const newCrop = new Crop({ name, quantity, pricePerKg });
        await newCrop.save();
        res.json({ message: "Crop added successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all crops
router.get("/", async (req, res) => {
    try {
        const crops = await Crop.find();
        res.json(crops);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update crop
router.put("/:id", async (req, res) => {
    try {
        const updatedCrop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedCrop);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete crop
router.delete("/:id", async (req, res) => {
    try {
        await Crop.findByIdAndDelete(req.params.id);
        res.json({ message: "Crop deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
