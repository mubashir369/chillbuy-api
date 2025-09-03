require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Database
const connectDB = require("./config/db");

// Routes
const vendorRoutes = require("./routes/vendorRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Cloudinary (initialize)
require("./config/cloudinary");

const app = express();

// 🔹 Connect to MongoDB
connectDB();

// 🔹 Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // For parsing form data

// 🔹 API Routes
app.use("/api/categories", categoryRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// 🔹 Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "API is running!" });
});

// 🔹 Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// 🔹 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

