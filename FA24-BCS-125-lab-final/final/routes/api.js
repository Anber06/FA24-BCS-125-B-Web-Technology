const router = require("express").Router();
const { isValidObjectId } = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/Order");

const SECRET = process.env.JWT_SECRET || "neutraglow-dev-secret";

// Custom middleware 2: login check
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    req.userId = jwt.verify(token, SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: "Please log in" });
  }
};

router.get("/products", async (req, res) => {
  res.json(await Product.find().sort({ createdAt: 1 }));
});

router.get("/products/:id", async (req, res) => {
  const product = isValidObjectId(req.params.id) && (await Product.findById(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Register and login
const sendToken = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1d" });
  res.status(status).json({ token, name: user.name });
};

router.post("/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: "Name, email and a password of 6+ characters are required" });
  }
  if (await User.findOne({ email })) {
    return res.status(400).json({ message: "Email already registered" });
  }
  const hash = await bcrypt.hash(password, 10);
  sendToken(res, 201, await User.create({ name, email, password: hash }));
});

router.post("/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email) });
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  sendToken(res, 200, user);
});

// Orders (only for logged-in users)
router.post("/orders", auth, async (req, res) => {
  const { items, phone, address } = req.body || {};
  if (!Array.isArray(items) || items.length === 0 || !phone || !address) {
    return res.status(400).json({ message: "Cart, phone and address are required" });
  }

  // Prices come from the database, not from the browser
  const list = [];
  for (const item of items) {
    const product = await Product.findOne({ _id: isValidObjectId(item?.id) ? item.id : null });
    if (!product || !product.stock || !Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ message: "Invalid item in cart" });
    }
    list.push({ id: product.id, name: product.name, price: product.price, qty: item.qty });
  }
  const total = list.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = await Order.create({ user: req.userId, items: list, total, phone, address });
  res.status(201).json(order);
});

module.exports = router;
