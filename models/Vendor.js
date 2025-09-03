const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    shopName: { type: String, required: true },
    ownerName: { type: String, required: true },
    gst: { type: String },

    username: { type: String, required: true, unique: true }, 
    password: { type: String, required: true }, 

    image: {
      logo: { type: String, required: true },
      coverImage: { type: String, required: true },
      images: [{ type: String }],
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ShopCategory",
      required: true,
    },
    subcategory: [{ type: String }],

    contact: {
      primaryPhone: { type: String, required: true },
      phone: { type: String },
      email: { type: String },
    },

    address: {
      place: { type: String },
      state: { type: String },
      city: { type: String },
      pin: { type: String },
      fullAddress: { type: String },
      gmap: { type: String },
      geoLocation: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },

    workingHours: [
      {
        day: { type: String, required: true },
        open: { type: String },
        close: { type: String },
        closed: { type: Boolean, default: false },
      },
    ],

    rating: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    isVerified: { type: Boolean, default: false },
    bookingEnabled: { type: Boolean, default: true },

    socialLinks: {
      facebook: { type: String },
      instagram: { type: String },
      website: { type: String },
    },

   
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", vendorSchema);
