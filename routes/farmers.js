// routes/farmers.js
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Farmer = require("../models/farmers"); // match the filename


// 📌 Signup Route
router.post("/signup", async (req, res) => {
    const { name, password } = req.body;
    try {
        const existingFarmer = await Farmer.findOne({ name });
        if (existingFarmer) {
            return res.status(400).json({ message: "Farmer already exists" });
        }
        const newFarmer = new Farmer({ name, password });
        await newFarmer.save();
        res.status(201).json({ message: "Signup successful" });
    } catch (err) {
        res.status(500).json({ message: "Error: " + err.message });
    }
});

// 📌 Login Route
router.post("/login", async (req, res) => {
    const { name, password } = req.body;
    try {
        const farmer = await Farmer.findOne({ name, password });
        if (!farmer) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        res.status(200).json({ message: "Login successful" });
    } catch (err) {
        res.status(500).json({ message: "Error: " + err.message });
    }
});

module.exports = router;
