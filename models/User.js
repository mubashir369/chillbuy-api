
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, trim: true },
    role: { type: String, default: "user", immutable: true },
    loginTime: { type: Date, default: null },
    logoutTime: { type: Date, default: null },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      postalCode: { type: String, trim: true },
      country: { type: String, trim: true },
    }
  },
  { timestamps: true } 
);

module.exports = mongoose.model("User", userSchema);
