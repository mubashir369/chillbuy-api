const express = require("express");
const router = express.Router();
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const { uploadCategory } = require("../config/cloudinary");

router.post(
  "/",
  uploadCategory.fields([
    { name: "image", maxCount: 1 }, // main image
    { name: "subImages", maxCount: 10 }, // subcategory images
  ]),
  createCategory
);
router.put(
  "/:id",
  uploadCategory.fields([
    { name: "image", maxCount: 1 },
    { name: "subImages", maxCount: 10 },
  ]),
  updateCategory
);

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.delete("/:id", deleteCategory);

module.exports = router;
