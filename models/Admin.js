const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin", immutable: true },
    loginTime: { type: Date, default: null },
    logoutTime: { type: Date, default: null },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Admin", adminSchema);
