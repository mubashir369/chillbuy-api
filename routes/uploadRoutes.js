const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const router = express.Router();

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer storage with dynamic folder
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: req.body.folder || "default",
    resource_type: "auto",
  }),
});

const upload = multer({ storage });


router.post("/single", upload.single("image"), (req, res) => {
  res.json({ url: req.file.path });
});


router.post("/multiple", upload.array("images", 10), (req, res) => {
  const urls = req.files.map((file) => file.path);
  res.json({ urls });
});

module.exports = router;
