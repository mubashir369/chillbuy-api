const bcrypt = require("bcrypt");
const Admin = require("../models/Admin");


const handleError = (res, status = 500, message = "Server error") => {
  return res.status(status).json({ success: false, message });
};

exports.createAdmin = async (req, res) => {
  try {
    
    
    const { username, password, email } = req.body;

  
    if (!username || !password || !email) {
      return handleError(res, 400, "Username, password, and email are required");
    }

   
    const existingAdmin = await Admin.findOne({
      $or: [{ username }, { email }]
    });

    
    if (existingAdmin) {
      return handleError(res, 400, "Username or email already exists");
    }


    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const admin = new Admin({ username, password: hashedPassword, email });
    await admin.save();

    res.status(201).json({
      success: true,
      data: { id: admin._id, username: admin.username, email: admin.email },
      message: "Admin created successfully"
    });
  } catch (error) {
    console.error(error);
    handleError(res);
  }
};


exports.updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    const admin = await Admin.findById(id);
    if (!admin) {
      return handleError(res, 404, "Admin not found");
    }


    if (username && username !== admin.username) {
      const exists = await Admin.findOne({ username });
      if (exists) return handleError(res, 400, "Username already exists");
      admin.username = username;
    }

    if (email && email !== admin.email) {
      const exists = await Admin.findOne({ email });
      if (exists) return handleError(res, 400, "Email already exists");
      admin.email = email;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(password, salt);
    }

    await admin.save();

    res.status(200).json({
      success: true,
      data: { id: admin._id, username: admin.username, email: admin.email },
      message: "Admin updated successfully"
    });
  } catch (error) {
    console.error(error);
    handleError(res);
  }
};
exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find(); // hide password
    res.status(200).json({ success: true, data: admins });
  } catch (error) {
    console.error(error);
    handleError(res);
  }
};