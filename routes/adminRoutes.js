const express = require("express");
const router = express.Router();
const { createAdmin, updateAdmin } = require("../controllers/adminController");


router.post("/", createAdmin);
router.put("/:id", updateAdmin);

module.exports = router;
