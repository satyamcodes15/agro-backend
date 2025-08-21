// server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Create Express app
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
const MONGO_URI = "mongodb+srv://Agroproject:Agroproject@cluster0.agcsban.mongodb.net/Agroproject?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Import routes
const farmerRoutes = require('./routes/farmers');
const cropRoutes = require("./routes/crops");
const buyersRoutes = require('./routes/buyers');

// Use routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/buyers", buyersRoutes);

// Start server
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
