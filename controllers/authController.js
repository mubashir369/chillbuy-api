const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Vendor = require("../models/Vendor");
const User = require("../models/User");
const Admin = require("../models/Admin");

exports.login = async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    console.log("req.bodyreq.body",req.body);
    

    if (!identifier || !password || !role)
      return res.status(400).json({ success: false, message: "Missing fields" });

    let Model;
    if (role === "vendor") Model = Vendor;
    else if (role === "user") Model = User;
    else if (role === "admin") Model = Admin;
    else return res.status(400).json({ success: false, message: "Invalid role" });

    // ✅ Query DB
    const account = await Model.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    });

    // ✅ Check if user exists
    if (!account) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // ✅ Check password
    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // ✅ Generate JWT
    const token = jwt.sign(
      { id: account._id, role: account.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      token,
      role: account.role,
      id: account._id,
      username: account.username,
      email: account.email,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
