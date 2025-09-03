const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Vendor = require("../models/Vendor");
const User = require("../models/User");
const Admin = require("../models/Admin");


exports.login = async (req, res) => {
  try {
    const { username, password, role } = req.body; 
    let Model;

    if (role === "vendor") Model = Vendor;
    else if (role === "user") Model = User;
    else if (role === "admin") Model = Admin;
    else return res.status(400).json({ success: false, message: "Invalid role" });

    const account = await Model.findOne({ username });
    if (!account) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) return res.status(401).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign(
      { id: account._id, role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({ success: true, token, role, id: account._id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
