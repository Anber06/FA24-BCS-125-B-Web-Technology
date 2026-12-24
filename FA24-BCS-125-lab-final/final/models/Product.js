const mongoose = require("mongoose");

const categories = ["brightening", "acne", "booster", "sensitive"];

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, enum: categories },
  image: String,
  description: String,
  ingredients: String,
  howToUse: String,
  stock: { type: Number, min: 0, default: 10 },
}, { timestamps: true, toJSON: { virtuals: true } });

const Product = mongoose.model("Product", productSchema);
Product.categories = categories;
module.exports = Product;
