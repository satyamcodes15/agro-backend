const express = require("express");
const router = express.Router();
const Buyers = require("../models/buyers"); // Updated to match model name
const Crop = require("../models/crops");

// ------------------- SIGNUP -------------------
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Buyers.findOne({ $or: [{ name }, { email }] });
    if (existing) return res.status(400).json({ message: "Buyer already exists" });

    const newBuyer = new Buyers({ name, email, password });
    await newBuyer.save();

    res.status(201).json({ message: "Signup successful", buyer: newBuyer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------- LOGIN -------------------
router.post("/login", async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const buyer = await Buyers.findOne({ name, password });
    if (!buyer) return res.status(401).json({ message: "Invalid credentials" });

    res.status(200).json({ message: "Login successful", buyer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------- BUY CROP -------------------
router.post("/buy", async (req, res) => {
  const { cropId, buyQuantity } = req.body;

  try {
    const crop = await Crop.findById(cropId);
    if (!crop) return res.status(404).json({ message: "Crop not found" });

    if (buyQuantity > crop.quantity) {
      return res.status(400).json({ message: `Only ${crop.quantity} kg available` });
    }

    crop.quantity -= buyQuantity;

    if (crop.quantity === 0) {
      await Crop.findByIdAndDelete(cropId);
    } else {
      await crop.save();
    }

    res.json({ 
      message: "Added to cart", 
      remainingQuantity: crop.quantity 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
