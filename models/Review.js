const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
   
    target: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "onModel", 
    },
    onModel: {
      type: String,
      required: true,
      enum: ["Vendor", "Product"],
    },

    
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String },

    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
