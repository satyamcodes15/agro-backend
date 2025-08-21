const mongoose = require("mongoose");

// Farmer Schema
const FarmerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    password: { type: String }
});

// ✅ Fix duplicate model declaration
const Farmer = mongoose.models.Farmer || mongoose.model("Farmer", FarmerSchema);

module.exports = Farmer;
