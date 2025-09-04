const express = require("express");
const router = express.Router();
const { createAdmin, updateAdmin, getAdmins } = require("../controllers/adminController");


router.post("/", createAdmin);
router.put("/:id", updateAdmin);
router.get("/", getAdmins);

module.exports = router;
