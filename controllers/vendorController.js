const Vendor = require("../models/Vendor");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// @desc    Get all vendors
// @route   GET /api/vendors
// @access  Public (you can secure later with auth)
const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find()
      .populate("category")
      .populate("services")
      .populate("offers")
      .populate("reviews")
      .populate("createdBy", "name email"); // show limited user info
    res.json({ success: true, data: vendors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id)
      .populate("category")
      .populate("services")
      .populate("offers")
      .populate("reviews")
      .populate("createdBy", "name email");

    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }

    res.json({ success: true, data: vendor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const createVendor = async (req, res) => {
  try {
    const { password, ...rest } = req.body;

    
    const hashedPassword = await bcrypt.hash(password, 10); 

   
    const vendor = new Vendor({
      ...rest,
      password: hashedPassword,
    });

    await vendor.save();

    res.status(201).json({ success: true, data: vendor });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.loginVendor = async (req, res) => {
  try {
    const { username, password } = req.body;

   
    const vendor = await Vendor.findOne({ username });
    if (!vendor) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }

   
    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid username or password" });
    }

   
    const token = jwt.sign(
      { id: vendor._id, username: vendor.username },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "7d" }
    );

  
    res.status(200).json({
      success: true,
      data: {
        vendorId: vendor._id,
        username: vendor.username,
        shopName: vendor.shopName,
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }

    res.json({ success: true, data: vendor });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


const deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);

    if (!vendor) {
      return res.status(404).json({ success: false, message: "Vendor not found" });
    }

    res.json({ success: true, message: "Vendor deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getVendors,
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor,
};
