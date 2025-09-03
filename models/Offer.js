const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor", required: true },
    title: { type: String, required: true },

    type: {
      type: String,
      enum: ["ALL", "SOME"],
      default: "ALL",
    },

    products: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],

    discount: { type: Number, required: true },
    discountType: {
      type: String,
      enum: ["FLAT", "UPTO"],
      default: "FLAT",
    },

    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Offer", offerSchema);
