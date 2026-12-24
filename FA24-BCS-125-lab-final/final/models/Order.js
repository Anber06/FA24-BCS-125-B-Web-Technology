const mongoose = require("mongoose");

module.exports = mongoose.model("Order", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: [{ id: String, name: String, price: Number, qty: Number }],
  total: Number,
  phone: String,
  address: String,
}, { timestamps: true }));
