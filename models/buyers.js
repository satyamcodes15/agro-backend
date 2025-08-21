const mongoose = require("mongoose");

const buyersSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Explicitly use the "vendors" collection in MongoDB
const Buyers = mongoose.model("Buyers", buyersSchema, "vendors");

module.exports = Buyers;
