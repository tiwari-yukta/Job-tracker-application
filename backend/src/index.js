const express = require('express');
const cors = require('cors');
const jobRoutes = require("./routes/jobRoutes");
require('dotenv').config();


const connectDB = require('./db'); // MongoDB connection

const app = express();
const PORT = process.env.PORT || 5000;

connectDB(); // Connect to MongoDB

// Middlewares
app.use(cors());           // Allow frontend to talk to backend
app.use(express.json()); // Parse incoming JSON body
app.use("/api/jobs", jobRoutes);  

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running! 🚀' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
