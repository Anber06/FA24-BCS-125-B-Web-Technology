const express = require("express");
const mongoose = require("mongoose");
const Order = require("../../models/Order");
const Product = require("../../models/Product");
const requireLogin = require("../../middlewares/auth");

const router = express.Router();

const shippingFields = ["name", "email", "phone", "address"];

const isValidQuantity = (quantity) =>
  Number.isInteger(quantity) && quantity >= 1 && quantity <= 10;

router.post("/", requireLogin, async (req, res) => {
  const { items, shippingInfo } = req.body || {};

  try {
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ msg: "The cart is empty" });
    }
    if (!shippingInfo || shippingFields.some((field) => !shippingInfo[field])) {
      return res.status(400).json({ msg: "All shipping details are required" });
    }
    if (!items.every((item) => item && isValidQuantity(item.quantity))) {
      return res.status(400).json({ msg: "Each quantity must be from 1 to 10" });
    }

    const products = await Promise.all(
      items.map((item) =>
        mongoose.isValidObjectId(item.productId) ? Product.findById(item.productId) : null
      )
    );
    if (products.includes(null)) {
      return res.status(400).json({ msg: "A product in the cart does not exist" });
    }

    const orderItems = items.map((item, index) => ({
      product: products[index].id,
      quantity: item.quantity,
      price: products[index].price,
    }));
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      user: req.session.userId,
      items: orderItems,
      total,
      shippingInfo,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
