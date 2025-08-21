// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const http = require('http');


// const farmerRoutes = require('./routes/farmers');
// const cropRoutes = require("./routes/crops");
// const buyersRoutes = require('./routes/buyers');
// const messagesRoute = require("./routes/messages");



// const app = express();
// app.use(cors());
// app.use(express.json());
// // mongodb+srv://satyam:MyStrongPassword@cluster0.abcde.mongodb.net/agrovision?retryWrites=true&w=majority
// // MongoDB connection
// mongoose.connect(
//   "mongodb://127.0.0.1:27017/agrovision",
//   { useNewUrlParser: true, useUnifiedTopology: true }
// ).then(() => console.log("✅ Connected to MongoDB"))
//  .catch(err => console.error("❌ MongoDB connection error:", err));

// // API routes
// app.use("/api/farmers", farmerRoutes);
// app.use("/api/buyers", buyersRoutes);
// app.use("/api/crops", cropRoutes);
// app.use("/api/messages", messagesRoute);

// // Create HTTP server
// const server = http.createServer(app);

// // Initialize chat Socket.IO server
// // chatRoutes.initChatServer(server);

// // Start server
// const PORT = process.env.PORT || 5005;
// server.listen(PORT, () => console.log(`🚀 Backend & Chat running on port ${PORT}`));
 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');

const farmerRoutes = require('./routes/farmers');
const cropRoutes = require("./routes/crops");
const buyersRoutes = require('./routes/buyers');
const setupChat = require("./routes/messages"); // ✅ Import chat setup function

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(
  "mongodb://127.0.0.1:27017/agrovision",
  { useNewUrlParser: true, useUnifiedTopology: true }
).then(() => console.log("✅ Connected to MongoDB"))
 .catch(err => console.error("❌ MongoDB connection error:", err));

// API routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/buyers", buyersRoutes);
app.use("/api/crops", cropRoutes);
// Remove: app.use("/api/messages", messagesRoute); 
// Chat will be handled via socket.io, not HTTP API

// Create HTTP server
const server = http.createServer(app);

// Initialize chat via Socket.IO
const io = require('socket.io')(server, { cors: { origin: '*' } });
setupChat(io); // Attach chat handlers

// Start server
const PORT = process.env.PORT || 5005;
server.listen(PORT, () => console.log(`🚀 Backend & Chat running on port ${PORT}`));
