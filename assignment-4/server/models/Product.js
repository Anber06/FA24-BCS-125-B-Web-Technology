const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: String,
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: String,
    largeImage: String,
    description: String,
    ingredients: String,
    howToUse: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
