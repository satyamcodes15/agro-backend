const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    pricePerKg: { type: Number, required: true }
});

module.exports = mongoose.model("Crop", cropSchema, "crops");
