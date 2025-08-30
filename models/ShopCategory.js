const mongoose = require("mongoose");

const shopCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image: { type: String }, 
    status: { type: String, default: "Active" }, // Added status field
    subcategories: [
      {
        name: { type: String, required: true },
        image: { type: String }, 
      },
    ],
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

module.exports = mongoose.model("ShopCategory", shopCategorySchema);


