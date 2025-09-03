const jwt = require("jsonwebtoken");
const Vendor = require("../models/Vendor");
const User = require("../models/User");
const Admin = require("../models/Admin");

exports.protect = (allowedRoles = []) => async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let currentUser = null;

    if (decoded.role === "admin") {
      currentUser = await Admin.findById(decoded.id).select("-password");
    } else if (decoded.role === "vendor") {
      currentUser = await Vendor.findById(decoded.id).select("-password");
    } else if (decoded.role === "user") {
      currentUser = await User.findById(decoded.id).select("-password");
    }

    if (!currentUser)
      return res.status(401).json({ success: false, message: "User not found" });

    req.user = currentUser;

    
    if (allowedRoles.length === 0 && decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin only" });
    }

    
    if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Token invalid" });
  }
};
