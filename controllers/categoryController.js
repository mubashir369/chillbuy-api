const ShopCategory = require("../models/ShopCategory");

// Get all categories
const getCategories = async (req, res) => {
  try {
    
    
    const categories = await ShopCategory.find();
    console.log(categories);
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single category by ID
const getCategoryById = async (req, res) => {
  try {
    const category = await ShopCategory.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    // main image (uploaded to Cloudinary by multer-storage-cloudinary)
    const image = req.files?.image?.[0]?.path || null;

    // handle subcategories
    let subcategories = [];
    if (req.body.subcategories) {
      try {
        subcategories = JSON.parse(req.body.subcategories);
      } catch (err) {
        console.error("❌ Failed to parse subcategories:", err.message);
      }
    }

    const category = new ShopCategory({
      name: req.body.name,
      image,
      subcategories,
      status: "Active",
    });

    await category.save();

    res.status(201).json(category);
  } catch (err) {
    console.error("❌ createCategory error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};



const updateCategory = async (req, res) => {
  const { name, image, subcategories, status } = req.body;

  // Validate subcategories
  const formattedSubcategories = Array.isArray(subcategories)
    ? subcategories.map(sub => ({ name: sub.name, image: sub.image }))
    : [];

  try {
    const category = await ShopCategory.findByIdAndUpdate(
      req.params.id,
      { name, image, status, subcategories: formattedSubcategories },
      { new: true }
    );
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete category
const deleteCategory = async (req, res) => {
  try {
    const category = await ShopCategory.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
