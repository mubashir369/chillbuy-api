require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

// 👉 Import cloudinary config so it's initialized
require("./config/cloudinary");

const app = express();

// Connect MongoDB Atlas
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/categories", require("./routes/categoryRoutes"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
